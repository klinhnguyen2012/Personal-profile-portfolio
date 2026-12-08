"use client";

import { useState } from "react";
import Image from "next/image";
import { toolboxGroups } from "./toolbox-content";
import { getImageDimensions } from "../../lib/image-dimensions";

export default function Toolbox() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <aside className="skills-panel" aria-labelledby="toolbox-title" data-reveal>
      <div className="toolbox-heading">
        <div>
          <p className="toolbox-kicker">Methods &amp; materials</p>
          <h3 id="toolbox-title">Tools I Use</h3>
        </div>
        <span aria-hidden="true">21</span>
      </div>
      <div className="toolbox-categories">
        {toolboxGroups.map((group) => (
          <section className="toolbox-category" key={group.number} data-reveal>
            <div className="toolbox-category-heading">
              <span>{group.number}</span>
              <h4>{group.title}</h4>
              <span className="toolbox-category-count">{String(group.tools.length).padStart(2, "0")} tools</span>
            </div>
            <ul className="toolbox-grid">
              {group.tools.map((tool) => {
                const tooltipId = `tool-tip-${tool.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;
                const isOpen = activeTool === tool.name;
                return (
                  <li className={`tool-item${isOpen ? " is-open" : ""}`} key={tool.name}>
                    <button
                      type="button"
                      className="tool-button"
                      aria-label={`Show how I use ${tool.name}`}
                      aria-describedby={tooltipId}
                      aria-pressed={isOpen}
                      onClick={() => setActiveTool(isOpen ? null : tool.name)}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") setActiveTool(null);
                      }}
                    >
                      <span className="tool-logo">
                        <Image
                          src={tool.logo}
                          alt=""
                          {...getImageDimensions(tool.logo)}
                          sizes="2.25rem"
                          loading="lazy"
                        />
                      </span>
                      <span className="tool-name">{tool.name}</span>
                      <span className="tool-tooltip" id={tooltipId} role="tooltip">{tool.tip}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <p className="toolbox-hint">Focus or tap a tool to see how I use it.</p>
    </aside>
  );
}
