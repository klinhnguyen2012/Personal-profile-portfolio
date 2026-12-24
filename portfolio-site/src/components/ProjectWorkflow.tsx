"use client";

import { useState } from "react";

const steps = [
  { title: "Understand", detail: "Frame the challenge, users, and constraints before deciding what to build." },
  { title: "Shape", detail: "Translate findings into requirements, user flows, priorities, and a workable plan." },
  { title: "Deliver", detail: "Coordinate design, development, and review against the agreed outcomes." },
];

export default function ProjectWorkflow() {
  const [active, setActive] = useState(0);
  return <section className="project-workflow" aria-label="Project workflow">
    <p className="project-overline">How the work moves</p>
    <div className="project-workflow-tabs" role="tablist" aria-label="Workflow stages">
      {steps.map((step, index) => <button key={step.title} id={`workflow-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls="workflow-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const next = (active + (event.key === "ArrowRight" ? 1 : steps.length - 1)) % steps.length;
          setActive(next);
          document.getElementById(`workflow-tab-${next}`)?.focus();
        }
      }}><span>0{index + 1}</span>{step.title}</button>)}
    </div>
    <div id="workflow-panel" className="project-workflow-panel" role="tabpanel" aria-labelledby={`workflow-tab-${active}`}><h3>{steps[active].title}</h3><p>{steps[active].detail}</p></div>
  </section>;
}
