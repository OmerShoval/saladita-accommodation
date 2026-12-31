"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { DEPOSIT, PRICES, usd } from "../prices";

const GUESTS = { private: 1, shared: 2 } as const;
type Kind = keyof typeof PRICES;
const KINDS: Kind[] = ["private", "shared"];

/** Counts smoothly from the old price to the new one. */
function useTween(target: number) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 550);
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      current.current = v;
      setValue(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // If the tab is in the background and frames never come, still land on the right price.
    const settle = setTimeout(() => { current.current = target; setValue(target); }, 700);
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); };
  }, [target]);
  return value;
}

export default function Rooms({ t }: { t: Content["rooms"] }) {
  const [kind, setKind] = useState<Kind>("private");
  const o = t[kind];
  const price = useTween(PRICES[kind]);

  return (
    <div className="split top">
      <div className="reveal">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="h2">{t.title.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>)}</h2>
        <p className="lead">{t.lead}</p>

        <div className="opts" role="radiogroup" aria-label={t.groupLabel}>
          {KINDS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className="opt" onClick={() => setKind(k)}>
              <span className="opt-dot" />
              <span className="opt-main">
                <span className="opt-title">{t[k].title}</span>
                <span className="opt-desc">{t[k].desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rate reveal" style={{ ["--d" as string]: "0.12s" }} aria-live="polite">
        <div className="rate-kicker">{o.title} · {t.dates}</div>
        <div className="rate-price">
          <span dir="ltr">{usd(DEPOSIT)}</span>
          <small>{t.deposit}</small>
        </div>
        <div className="rate-full"><span>{t.full}</span><b dir="ltr">{usd(price)}</b></div>
        <p className="rate-terms">{t.terms}</p>
        <p className="rate-line">{t.line}</p>

        {/* Four guest rooms; only yours is filled in — one guest, or you and your partner. */}
        <div className="doors" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <div className={`door${n === 3 ? " mine" : ""}`} key={n}>
              <span className="door-n">{n}</span>
              {n === 3 && (
                <span className="door-g" key={kind}>
                  {Array.from({ length: GUESTS[kind] }).map((_, g) => (
                    <i key={g} style={{ animationDelay: `${g * 0.12}s` }} />
                  ))}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="doors-cap"><b>{t.yourRoom}</b> · {o.cap}</div>

        <div className="rate-foot">
          <b>{t.footBold}</b> {t.foot}
        </div>
      </div>
    </div>
  );
}
