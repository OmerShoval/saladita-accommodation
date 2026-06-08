import Image from "next/image";

export default function Home() {
  return (
    <main style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#faf8f5", color: "#1a1a1a" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 40px",
        background: "rgba(250, 248, 245, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}>
        <span style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: "#8b7355" }}>
          Saladita Surf Clinic
        </span>
        <span style={{ fontSize: 13, letterSpacing: "0.08em", color: "#555", fontWeight: 400 }}>
          Jan 5 – 15, 2027
        </span>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", minHeight: 600 }}>
        <Image
          src="/images/pool-aerial.jpg"
          alt="Villa pool with palm trees"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 100%)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "0 24px",
        }}>
          <p style={{ fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: 20, fontWeight: 400 }}>
            January 5 – 15, 2027 · Saladita, Mexico
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 7vw, 88px)",
            fontWeight: 400,
            color: "#fff",
            lineHeight: 1.1,
            marginBottom: 24,
            maxWidth: 700,
          }}>
            Your Home<br />at Saladita
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 420, lineHeight: 1.7, fontWeight: 300 }}>
            A modern villa steps from the best longboard wave in Mexico — where the clinic begins before you even hit the water.
          </p>
          <a href="#the-space" style={{
            marginTop: 48, display: "inline-block",
            padding: "14px 36px",
            border: "1px solid rgba(255,255,255,0.6)",
            color: "#fff",
            fontSize: 13,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            borderRadius: 2,
            backdropFilter: "blur(4px)",
            background: "rgba(255,255,255,0.08)",
            transition: "all 0.2s",
          }}>
            Explore the Space
          </a>
        </div>
        {/* scroll cue */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          ↓
        </div>
      </section>

      {/* DATES STRIP */}
      <section style={{
        background: "#1a1a1a", color: "#fff",
        padding: "28px 40px",
        display: "flex", justifyContent: "center", alignItems: "center",
        gap: "clamp(24px, 6vw, 80px)",
        flexWrap: "wrap",
      }}>
        {[
          { label: "Arrival", value: "January 5", sub: "2027" },
          { label: "Duration", value: "10 Nights", sub: "11 Days" },
          { label: "Departure", value: "January 15", sub: "2027" },
          { label: "Location", value: "Saladita", sub: "Guerrero, Mexico" },
        ].map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8b7355", marginBottom: 6 }}>{item.label}</div>
            <div style={{ fontSize: 22, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 400 }}>{item.value}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{item.sub}</div>
          </div>
        ))}
      </section>

      {/* THE SPACE */}
      <section id="the-space" style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 64, maxWidth: 560 }}>
          <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "#8b7355", marginBottom: 16 }}>The Space</p>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 20 }}>
            Built for rest.<br />Built for flow.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: "#555", fontWeight: 300 }}>
            A beautifully designed two-storey villa surrounded by palms. Every detail — from the concrete beds to the vine-wrapped ceilings — is made for people who move between intensity and stillness.
          </p>
        </div>

        {/* Big image + small side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div style={{ position: "relative", height: 520, gridColumn: "1 / 2", borderRadius: 4, overflow: "hidden" }}>
            <Image src="/images/villa-exterior.jpg" alt="Villa exterior" fill style={{ objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ position: "relative", flex: 1, borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/pool-close.jpg" alt="Pool with loungers" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", flex: 1, borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/kitchen-dining.jpg" alt="Open kitchen and dining" fill style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
        {/* Bottom row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ position: "relative", height: 340, borderRadius: 4, overflow: "hidden" }}>
            <Image src="/images/bedroom.jpg" alt="Bedroom" fill style={{ objectFit: "cover" }} />
          </div>
          <div style={{ position: "relative", height: 340, borderRadius: 4, overflow: "hidden" }}>
            <Image src="/images/bedroom-workspace.jpg" alt="Bedroom workspace and wardrobe" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section style={{ background: "#f0ebe2", padding: "80px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "#8b7355", marginBottom: 16 }}>What&apos;s Included</p>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 400, marginBottom: 56, lineHeight: 1.2 }}>
            Everything you need,<br />nothing you don&apos;t.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40 }}>
            {[
              { icon: "🏊", title: "Private Pool", desc: "A long lap pool framed by palms — for recovery, cooling off, or just floating." },
              { icon: "🛏", title: "Private Rooms", desc: "Minimalist rooms with king beds, concrete headboards, AC, and built-in wardrobes." },
              { icon: "🍳", title: "Full Kitchen", desc: "A chef-grade open kitchen with everything you need to cook for the group." },
              { icon: "🪢", title: "Hammock Lounge", desc: "A rope-net ceiling lounge above the courtyard — ideal for stretching and decompressing." },
              { icon: "🎬", title: "Movie Nights", desc: "Projector setup for surf film evenings after long days in the water." },
              { icon: "🪑", title: "Workspace", desc: "Each room has a built-in concrete desk for those who need to stay connected." },
              { icon: "❄️", title: "Air Conditioning", desc: "Every room is fully air-conditioned for a deep night's sleep." },
              { icon: "🌴", title: "Tropical Garden", desc: "Vine-covered walls and palm trees throughout — nature woven into the architecture." },
            ].map((a) => (
              <div key={a.title}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{a.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 8 }}>{a.title}</div>
                <div style={{ fontSize: 14, color: "#666", lineHeight: 1.7, fontWeight: 300 }}>{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE VIBE — community */}
      <section style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "#8b7355", marginBottom: 16 }}>The Community</p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400, marginBottom: 20, lineHeight: 1.2 }}>
              Surf together.<br />Eat together.<br />Live together.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#555", fontWeight: 300, marginBottom: 20 }}>
              The villa isn&apos;t just a place to sleep — it&apos;s where the clinic actually happens. Shared dinners around the long wooden table. Morning coffee before dawn paddles. Late evenings watching surf films.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#555", fontWeight: 300 }}>
              The people you stay with become the people who push you in the water. That&apos;s always been the best part of Saladita.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ position: "relative", height: 280, borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/group-dinner.jpg" alt="Group dinner" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", height: 280, borderRadius: 4, overflow: "hidden", marginTop: 40 }}>
              <Image src="/images/movie-night.jpg" alt="Movie night" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", height: 220, borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/hammock-lounge.jpg" alt="Hammock net lounge" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", height: 220, borderRadius: 4, overflow: "hidden", marginTop: -20 }}>
              <Image src="/images/kitchen-dining.jpg" alt="Dining area" fill style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* THE SURF — full bleed */}
      <section style={{ position: "relative", height: 560 }}>
        <Image src="/images/surf-girl.jpg" alt="Surfing at Saladita" fill style={{ objectFit: "cover", objectPosition: "center 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 60%)" }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          justifyContent: "center", padding: "0 80px",
          maxWidth: 680,
        }}>
          <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 16 }}>The Wave</p>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 52px)", fontWeight: 400, color: "#fff", lineHeight: 1.2, marginBottom: 20 }}>
            A longboarder&apos;s paradise, right outside the door.
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontWeight: 300, maxWidth: 460 }}>
            Saladita is one of the world&apos;s great longboard waves — a long, mellow point break that lets you practice footwork, trim, and flow for as long as your legs hold out. It&apos;s a 5-minute walk from the front door.
          </p>
        </div>
      </section>

      {/* SURF GALLERY */}
      <section style={{ padding: "80px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { src: "/images/surf-instructor.jpg", alt: "Surf instructor on wave" },
            { src: "/images/surf-two.jpg", alt: "Two surfers on a wave" },
            { src: "/images/surf-beach.jpg", alt: "Surfers on the beach" },
            { src: "/images/surf-rainbow.jpg", alt: "Surfing with rainbow" },
            { src: "/images/surf-group.jpg", alt: "Surf group on the beach" },
            { src: "/images/surf-session.jpg", alt: "Surf session in the water" },
          ].map((img) => (
            <div key={img.src} style={{ position: "relative", height: 260, borderRadius: 4, overflow: "hidden" }}>
              <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </section>

      {/* SCHEDULE / STAY DETAILS */}
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          <div>
            <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "#8b7355", marginBottom: 16 }}>Your Stay</p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 24 }}>
              January 5 – 15<br />2027
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontWeight: 300 }}>
              Ten nights at the villa. Eleven days of surf sessions, coaching, rest, and good food. The structure gives you everything — the space gives you freedom.
            </p>
          </div>
          <div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, marginBottom: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b7355", marginBottom: 12 }}>Arrival</div>
              <div style={{ fontSize: 18, fontFamily: "'Playfair Display', serif" }}>Sunday, January 5</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Check-in from 3:00 PM — Welcome dinner in the evening</div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, marginBottom: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b7355", marginBottom: 12 }}>During Your Stay</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                Morning surf sessions · Group coaching · Afternoon rest · Shared meals · Evening surf films and theory sessions
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, marginBottom: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b7355", marginBottom: 12 }}>Departure</div>
              <div style={{ fontSize: 18, fontFamily: "'Playfair Display', serif" }}>Wednesday, January 15</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Check-out by 11:00 AM</div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b7355", marginBottom: 12 }}>Getting There</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                Fly into Ixtapa/Zihuatanejo (ZIH) — 45-minute transfer arranged for all clinic participants. Full logistics details sent upon registration.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING / FOOTER */}
      <section style={{ position: "relative", height: 480 }}>
        <Image src="/images/surf-rainbow.jpg" alt="Surfing at Saladita" fill style={{ objectFit: "cover", objectPosition: "center 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "0 24px",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(32px, 5vw, 64px)",
            fontWeight: 400, color: "#fff",
            lineHeight: 1.15, marginBottom: 20,
          }}>
            See you in the water.
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            January 5 – 15, 2027 · Saladita, Mexico
          </p>
        </div>
      </section>

      <footer style={{
        background: "#111", color: "rgba(255,255,255,0.35)",
        padding: "28px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: 12, letterSpacing: "0.05em",
        flexWrap: "wrap", gap: 12,
      }}>
        <span>Saladita Surf Clinic · 2027</span>
        <span>Jan 5 – Jan 15 · Saladita, Guerrero, Mexico</span>
      </footer>

    </main>
  );
}
