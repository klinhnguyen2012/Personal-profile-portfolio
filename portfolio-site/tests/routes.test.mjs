import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:5173";
const routes = [
  "/",
  "/about",
  "/learn/rmit-university",
  "/learn/dcc-dragon-capital",
  "/learn/illustrator",
  "/projects/dragon-capital",
];

test("portfolio routes render with responsive Next image markup", async () => {
  let optimizedImageUrl;

  for (const route of routes) {
    const response = await fetch(new URL(route, baseUrl));
    assert.equal(response.status, 200, `${route} should render`);

    const html = await response.text();
    const images = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);
    assert.ok(images.length > 0, `${route} should include images`);

    for (const tag of images) {
      const hasDimensions = /\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag);
      assert.ok(hasDimensions || /\bdata-nimg="fill"/.test(tag), `${route} image should reserve layout space`);
      assert.match(tag, /\bloading="(?:lazy|eager)"|\bfetchPriority="high"/, `${route} image should declare loading behavior or high fetch priority`);

      const source = tag.match(/\bsrc="([^"]+)"/)?.[1]?.replaceAll("&amp;", "&");
      if (!optimizedImageUrl && source?.startsWith("/_next/image?")) {
        optimizedImageUrl = new URL(source, baseUrl);
      }
    }
  }

  assert.ok(optimizedImageUrl, "Next should optimize local images through its image endpoint");
  const optimizedResponse = await fetch(optimizedImageUrl);
  assert.equal(optimizedResponse.status, 200, "Next image optimization endpoint should return an image");
  assert.match(optimizedResponse.headers.get("content-type") ?? "", /^image\//);
});
