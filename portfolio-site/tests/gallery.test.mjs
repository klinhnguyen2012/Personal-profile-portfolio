import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const chrome = process.env.CHROME_BIN ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const baseUrl = process.env.BASE_URL ?? "http://localhost:5173";

async function waitFor(check, timeout = 10_000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const value = await check();
    if (value) return value;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Timed out waiting for browser state");
}

test("project gallery opens, navigates, closes, and restores focus", { skip: !existsSync(chrome) }, async () => {
  const profile = mkdtempSync(join(tmpdir(), "portfolio-gallery-"));
  const browser = spawn(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  let socket;
  try {
    const port = await waitFor(() => {
      const file = join(profile, "DevToolsActivePort");
      return existsSync(file) ? Number(readFileSync(file, "utf8").split("\n")[0]) : null;
    });
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    socket = new WebSocket(tabs.find((tab) => tab.type === "page").webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });
    let id = 0;
    const pending = new Map();
    socket.addEventListener("message", ({ data }) => {
      const response = JSON.parse(data);
      if (!response.id) return;
      const promise = pending.get(response.id);
      if (!promise) return;
      pending.delete(response.id);
      if (response.error) promise.reject(new Error(response.error.message));
      else promise.resolve(response.result);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const requestId = ++id;
      pending.set(requestId, { resolve, reject });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
      return result.result.value;
    };

    await send("Page.navigate", { url: `${baseUrl}/projects/ahafood-ai` });
    await waitFor(() => evaluate("!!document.querySelector('[data-gallery-trigger]')"));
    await waitFor(async () => {
      await evaluate("document.querySelector('[data-gallery-trigger]').click()");
      return evaluate("document.querySelector('[data-gallery-dialog]').open");
    });
    assert.equal(await evaluate("document.querySelector('[data-gallery-count]').textContent.trim()"), "1 / 6");
    await evaluate("document.querySelector('[data-gallery-next]').click()");
    assert.equal(await evaluate("document.querySelector('[data-gallery-count]').textContent.trim()"), "2 / 6");
    await evaluate("document.querySelector('[data-gallery-dialog]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))");
    assert.equal(await evaluate("document.querySelector('[data-gallery-count]').textContent.trim()"), "1 / 6");
    if (process.env.CAPTURE_GALLERY) {
      const capture = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync("/tmp/portfolio-gallery-desktop.png", Buffer.from(capture.data, "base64"));
    }
    await evaluate("document.querySelector('[data-gallery-close]').click()");
    assert.equal(await evaluate("document.querySelector('[data-gallery-dialog]').open"), false);
    assert.equal(await evaluate("document.activeElement === document.querySelector('[data-gallery-trigger]')"), true);

    await evaluate("document.querySelector('[data-gallery-trigger]').click()");
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await waitFor(() => evaluate("!document.querySelector('[data-gallery-dialog]').open"));
    await waitFor(() => evaluate("document.activeElement === document.querySelector('[data-gallery-trigger]')"));

    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const mobile = await evaluate("({ pageWidth: document.documentElement.scrollWidth, viewportWidth: window.innerWidth, trackWidth: document.querySelector('.project-detail-gallery-track').scrollWidth, visibleTrackWidth: document.querySelector('.project-detail-gallery-track').clientWidth })");
    assert.ok(mobile.pageWidth <= mobile.viewportWidth, "mobile page should not overflow horizontally");
    assert.ok(mobile.trackWidth > mobile.visibleTrackWidth, "mobile gallery should scroll horizontally");
    await evaluate("document.querySelector('.project-detail-gallery-track').scrollLeft = 220");
    assert.ok(await evaluate("document.querySelector('.project-detail-gallery-track').scrollLeft > 0"), "mobile gallery should accept horizontal scrolling");
    if (process.env.CAPTURE_GALLERY) {
      await evaluate("document.querySelector('.project-detail-gallery').scrollIntoView()");
      const capture = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync("/tmp/portfolio-gallery-mobile.png", Buffer.from(capture.data, "base64"));
    }

    for (const [route, count] of [["/projects/lumos-edu", 3], ["/projects/kopymatch", 4], ["/projects/pathplanner-ai", 6], ["/projects/eucerin-skin-diary", 2]]) {
      await send("Page.navigate", { url: `${baseUrl}${route}` });
      await waitFor(() => evaluate(`location.pathname === '${route}' && document.querySelectorAll('[data-gallery-trigger]').length === ${count}`));
    }
    await send("Page.navigate", { url: `${baseUrl}/projects/zest-aroma` });
    await waitFor(() => evaluate("location.pathname === '/projects/zest-aroma' && !!document.querySelector('.project-gallery-pdf-link')"));
    assert.equal(await evaluate("document.querySelectorAll('[data-gallery-trigger]').length"), 0);
  } finally {
    socket?.close();
    browser.kill("SIGKILL");
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  }
});
