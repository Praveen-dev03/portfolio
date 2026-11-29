import { useEffect, useState } from "react";

const TECH_STACK = [
  "Python",
  "FastAPI",
  "LLMs",
  "RAG",
  "LangChain",
  "Ollama",
  "Guardrails",
  "PostgreSQL",
  "pgvector",
  "Redis",
  "Celery",
  "React",
  "TypeScript",
  "Docker",
];

const STEPS = [
  { cmd: "whoami", type: "text", output: "Praveen M" },
  { cmd: "cat role.txt", type: "text", output: "AI-first Backend & Full Stack Developer" },
  { cmd: "ls tech-stack/", type: "pills", output: TECH_STACK },
];

export default function TerminalCard() {
  const [completed, setCompleted] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [typedCmd, setTypedCmd] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [pillActive, setPillActive] = useState(0);

  useEffect(() => {
    if (stepIndex >= STEPS.length) return undefined;
    const step = STEPS[stepIndex];
    let i = 0;
    setTypedCmd("");
    setShowOutput(false);

    const typeTimer = setInterval(() => {
      i++;
      setTypedCmd(step.cmd.slice(0, i));
      if (i >= step.cmd.length) {
        clearInterval(typeTimer);
        setTimeout(() => {
          setShowOutput(true);
          setTimeout(
            () => {
              setCompleted((prev) => [...prev, step]);
              setStepIndex((idx) => idx + 1);
            },
            step.type === "pills" ? 1500 : 650
          );
        }, 200);
      }
    }, 45);

    return () => clearInterval(typeTimer);
  }, [stepIndex]);

  const pillsRevealed = completed.some((s) => s.type === "pills") || (STEPS[stepIndex]?.type === "pills" && showOutput);

  useEffect(() => {
    if (!pillsRevealed) return undefined;
    const id = setInterval(() => setPillActive((p) => (p + 1) % TECH_STACK.length), 1400);
    return () => clearInterval(id);
  }, [pillsRevealed]);

  const activeStep = STEPS[stepIndex];
  const finished = stepIndex >= STEPS.length;
  const lineCount = completed.length * 2 + (finished ? 1 : 2);

  return (
    <div className="terminal-card">
      <div className="terminal-head">
        <span className="terminal-dot red"></span>
        <span className="terminal-dot yellow"></span>
        <span className="terminal-dot green"></span>
        <span className="terminal-live">
          <span className="terminal-live-dot"></span>LIVE
        </span>
        <span className="terminal-shell-badge">zsh</span>
      </div>

      <div className="terminal-body">
        {completed.map((step, i) => (
          <div className="terminal-block" key={i}>
            <div className="terminal-line">
              <span className="terminal-prompt-user">praveen@dev</span>{" "}
              <span className="terminal-prompt-path">~</span> $ {step.cmd}
            </div>
            {step.type === "text" ? (
              <div className="terminal-output">{step.output}</div>
            ) : (
              <div className="terminal-pills">
                {step.output.map((tech, ti) => (
                  <span className={`terminal-pill${ti === pillActive ? " active" : ""}`} key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {!finished && (
          <div className="terminal-block">
            <div className="terminal-line">
              <span className="terminal-prompt-user">praveen@dev</span>{" "}
              <span className="terminal-prompt-path">~</span> $ {typedCmd}
              {!showOutput && <span className="terminal-cursor"></span>}
            </div>
            {showOutput && activeStep.type === "text" && <div className="terminal-output">{activeStep.output}</div>}
            {showOutput && activeStep.type === "pills" && (
              <div className="terminal-pills">
                {activeStep.output.map((tech, ti) => (
                  <span className={`terminal-pill${ti === pillActive ? " active" : ""}`} key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className="terminal-line">
            <span className="terminal-prompt-user">praveen@dev</span> <span className="terminal-prompt-path">~</span>{" "}
            $ <span className="terminal-cursor"></span>
          </div>
        )}
      </div>

      <div className="terminal-foot">
        <span>UTF-8</span>
        <span>LN {lineCount}</span>
        <span>NODE 20</span>
        <span><span className="dot-main"></span>MAIN</span>
      </div>
    </div>
  );
}
