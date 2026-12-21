import { useEffect, useRef, useState } from "react";
import site from "../data/site.json";
import cfg from "../data/popups.json";
import PlayButton from "./PlayButton.jsx";

const KEY = "vayushare_popup_done";
const read = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } };
const write = () => { try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ } };

export default function PopupManager() {
  const [index, setIndex] = useState(-1); // -1 = hidden
  const done = useRef(read());
  const shown = useRef(0);

  useEffect(() => {
    let timer;
    const show = () => {
      if (done.current) return;
      setIndex(shown.current % cfg.items.length);
      shown.current += 1;
      // next popup is scheduled again after it
      timer = setTimeout(show, cfg.repeatEverySec * 1000);
    };
    timer = setTimeout(show, cfg.firstDelaySec * 1000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => setIndex(-1);
  const downloaded = () => { done.current = true; write(); close(); };

  if (index < 0) return null;
  const p = cfg.items[index];

  return (
    <>
      {p.variant === "modal" && <div className="ov" onClick={close} />}
      <div className={`pop p-${p.variant}`} role="dialog" aria-label={p.title}>
        <button className="x" type="button" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        {p.variant !== "top" && <img src={site.logo} alt="" />}
        <div className="pop-body">
          <h4>{p.title}</h4>
          {p.text && <p>{p.text}</p>}
          {p.variant !== "top" && <PlayButton small text={p.button} onClick={downloaded} />}
        </div>
        {p.variant === "top" && <PlayButton small light text={p.button} onClick={downloaded} />}
      </div>
    </>
  );
}
