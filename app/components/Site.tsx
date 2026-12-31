import Image from "next/image";
import { Fragment } from "react";
import { content, type Lang } from "../content";
import Nav from "./Nav";
import Gallery from "./Gallery";
import Rooms from "./Rooms";
import { DEPOSIT, usd } from "../prices";

const SPACE = ["villa-exterior", "pool-close", "kitchen-dining", "bedroom", "bedroom-workspace"];
const COMMUNITY = ["group-dinner", "movie-night", "hammock-lounge", "pool-aerial"];
const SURF = ["surf-instructor", "surf-two", "surf-beach", "surf-rainbow", "surf-group", "surf-session"];

const shots = (names: string[], alts: string[]) => names.map((n, i) => ({ src: `/images/${n}.jpg`, alt: alts[i] }));

function Lines({ t }: { t: string[] }) {
  return <>{t.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>)}</>;
}

const delay = (s: number) => ({ ["--d" as string]: `${s}s` });

/** The whole page, in one language. */
export default function Site({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <main lang={lang} dir={lang === "he" ? "rtl" : "ltr"}>
      <Nav t={t.nav} />

      {/* HERO */}
      <section className="hero">
        <Image src="/images/pool-aerial.jpg" alt={t.hero.alt} fill priority sizes="100vw" className="hero-img" style={{ objectFit: "cover" }} />
        <div className="hero-shade" />
        <div className="hero-inner">
          <p className="hero-date">{t.hero.date}</p>
          <h1><Lines t={t.hero.title} /></h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="pill"><i />{t.hero.pill}</div>
          <div className="hero-btns">
            <a href="#the-space" className="btn btn-ghost">{t.hero.explore}</a>
            <a href="#rooms" className="btn btn-light">{t.nav.cta} · <span dir="ltr">{usd(DEPOSIT)}</span></a>
          </div>
        </div>
        <div className="scroll-cue" />
      </section>

      {/* FACTS STRIP */}
      <section className="facts">
        {t.facts.map((f) => (
          <div key={f.label}>
            <div className="fact-label">{f.label}</div>
            <div className="fact-value">{f.value}</div>
            <div className="fact-sub">{f.sub}</div>
          </div>
        ))}
      </section>

      {/* THE SPACE */}
      <section id="the-space" className="wrap">
        <div className="reveal" style={{ marginBottom: 56, maxWidth: 560 }}>
          <p className="eyebrow">{t.space.eyebrow}</p>
          <h2 className="h2"><Lines t={t.space.title} /></h2>
          <p className="lead">{t.space.lead}</p>
        </div>
        <Gallery shots={shots(SPACE, t.space.alts)} ui={t.ui} className="g-space" sizes="(max-width: 760px) 100vw, 60vw" />
      </section>

      {/* FOUR GUEST ROOMS */}
      <section className="dark">
        <div className="wrap split">
          <div className="five-num reveal" aria-hidden="true">4</div>
          <div className="reveal" style={delay(0.12)}>
            <p className="eyebrow">{t.five.eyebrow}</p>
            <h2 className="h2"><Lines t={t.five.title} /></h2>
            <p className="lead">{t.five.lead}</p>
            <div className="five-points">
              {t.five.points.map((p) => (
                <div key={p.k}><b>{p.k}</b><span>{p.v}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="paper">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">{t.amenities.eyebrow}</p>
            <h2 className="h2"><Lines t={t.amenities.title} /></h2>
          </div>
          <div className="amen">
            {t.amenities.items.map((a, i) => (
              <div key={a.title} className="reveal" style={delay((i % 4) * 0.07)}>
                <div className="amen-n">{String(i + 1).padStart(2, "0")}</div>
                <div className="amen-t">{a.title}</div>
                <div className="amen-d">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="wrap">
        <div className="split">
          <div className="reveal">
            <p className="eyebrow">{t.community.eyebrow}</p>
            <h2 className="h2"><Lines t={t.community.title} /></h2>
            <p className="lead" style={{ marginBottom: 20 }}>{t.community.p1}</p>
            <p className="lead">{t.community.p2}</p>
          </div>
          <div style={{ paddingBottom: 40 }}>
            <Gallery shots={shots(COMMUNITY, t.community.alts)} ui={t.ui} className="g-community" sizes="(max-width: 860px) 50vw, 25vw" />
          </div>
        </div>
      </section>

      {/* THE DAILY FLOW */}
      <section id="flow" className="dark">
        <div className="wrap split top">
          <div className="flow-head reveal">
            <p className="eyebrow">{t.flow.eyebrow}</p>
            <h2 className="h2"><Lines t={t.flow.title} /></h2>
            <p className="lead">{t.flow.lead}</p>
            <p className="flow-outro">{t.flow.outro}</p>
          </div>
          <ol className="flow">
            {t.flow.items.map((it, i) => (
              <li key={it.title} className="flow-item reveal" style={delay(Math.min(i, 3) * 0.06)}>
                <div className="flow-time">{it.time}</div>
                <div className="flow-title">{it.title}</div>
                <div className="flow-text">{it.text}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* THE WAVE */}
      <section className="wave">
        <Image src="/images/surf-girl.jpg" alt={t.wave.alt} fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 30%" }} />
        <div className="wave-shade" />
        <div className="wave-text reveal">
          <p className="eyebrow">{t.wave.eyebrow}</p>
          <h2 className="h2"><Lines t={t.wave.title} /></h2>
          <p className="lead">{t.wave.lead}</p>
        </div>
      </section>

      {/* SURF GALLERY */}
      <section className="wrap" style={{ paddingBlock: "clamp(48px, 7vw, 80px)" }}>
        <Gallery shots={shots(SURF, t.wave.alts)} ui={t.ui} className="g-surf" sizes="(max-width: 760px) 50vw, 33vw" />
      </section>

      {/* ROOMS & RATES */}
      <section id="rooms" className="paper">
        <div className="wrap">
          <Rooms t={t.rooms} />
          <div className="beds reveal">
            <h3>{t.rooms.guest.title}</h3>
            <p className="lead">{t.rooms.guest.note}</p>
            <div className="amen">
              {t.rooms.guest.items.map((r) => (
                <div key={r.n}>
                  <div className="amen-n">{r.n}</div>
                  <div className="amen-t">{r.title}</div>
                  <div className="amen-d">{r.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* YOUR STAY */}
      <section className="dark">
        <div className="wrap split top">
          <div className="reveal">
            <p className="eyebrow">{t.stay.eyebrow}</p>
            <h2 className="h2"><Lines t={t.stay.title} /></h2>
            <p className="lead" style={{ fontSize: 15 }}>{t.stay.lead}</p>
          </div>
          <div className="tl reveal" style={delay(0.12)}>
            {t.stay.items.map((it) => (
              <div className="tl-item" key={it.label}>
                <div className="tl-label">{it.label}</div>
                {it.title && <div className="tl-title">{it.title}</div>}
                <div className="tl-text">{it.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="closing">
        <Image src="/images/surf-rainbow.jpg" alt={t.wave.alt} fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
        <div className="closing-in reveal">
          <h2>{t.closing.title}</h2>
          <p>{t.closing.line1}<br />{t.closing.line2}</p>
          <a href="#rooms" className="btn btn-light" style={{ marginTop: 30 }}>{t.nav.cta}</a>
        </div>
      </section>

      <footer className="footer">
        <span>{t.footer.left}</span>
        <span>{t.footer.right}</span>
      </footer>
    </main>
  );
}
