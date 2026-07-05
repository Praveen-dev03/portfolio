import { useEffect, useRef, useState } from "react";

const BOOT_STEPS = ["booting up", "compiling assets", "loading modules", "connecting to github", "rendering universe"];

export default function BootLoader({ onDone }) {
  const [doneSteps, setDoneSteps] = useState([]);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const stepRef = useRef(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    function runStep() {
      const i = stepRef.current;
      if (i >= BOOT_STEPS.length) {
        setTimeout(() => {
          setHidden(true);
          document.body.style.overflow = "";
          setTimeout(() => {
            setRemoved(true);
            onDone?.();
          }, 700);
        }, 250);
        return;
      }
      setDoneSteps((prev) => [...prev, { text: BOOT_STEPS[i], done: false }]);
      setTimeout(() => {
        setDoneSteps((prev) => prev.map((s, idx) => (idx === i ? { ...s, done: true } : s)));
        stepRef.current += 1;
        runStep();
      }, 260 + Math.random() * 220);
    }

    const start = setTimeout(runStep, 300);
    return () => clearTimeout(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (removed) return null;

  const pct = Math.round((doneSteps.filter((s) => s.done).length / BOOT_STEPS.length) * 100);

  return (
    <div id="boot" className={hidden ? "hidden" : ""} aria-hidden="true">
      <div className="boot-terminal">
        <div className="boot-bar">
          <span className="boot-dot"></span>
          <span className="boot-dot"></span>
          <span className="boot-dot"></span>
          <span className="boot-title">praveen@portfolio: ~</span>
        </div>
        <div className="boot-body">
          <div id="boot-lines">
            {doneSteps.map((s, i) => (
              <div className={`line${s.done ? " done" : ""}`} key={i}>
                {s.text}
              </div>
            ))}
          </div>
          <div className="boot-progress">
            <div id="boot-fill" style={{ width: `${pct}%` }}></div>
          </div>
          <div className="boot-foot">
            <span>{pct}%</span>
            <span>loading experience</span>
          </div>
        </div>
      </div>
    </div>
  );
}
