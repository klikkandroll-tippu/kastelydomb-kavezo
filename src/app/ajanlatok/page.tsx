import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

// The active list is rendered using the campaign's Budapest-time validity.
// The previous Christmas offer remains available at its original archived URL.
export const dynamic = "force-dynamic";

const title = "Aktuális éttermi ajánlatok Várpalotán | Kastélydomb";
const description = "Ismerje meg a Kastélydomb Kávézó és Étterem aktuális akcióit és szezonális ajánlatait Várpalotán.";
const pizzaStart = Date.parse("2026-12-28T00:00:00+01:00");
const pizzaEnd = Date.parse("2027-01-04T00:00:00+01:00");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ajanlatok" },
  openGraph: {
    title, description, url: "/ajanlatok", locale: "hu_HU", type: "website",
    images: ["/images/kastelydomb-kavezo-es-etterem-varpalota-etterem.webp"],
  },
};

export default function Offers() {
  const now = Date.now();
  const pizzaActive = now >= pizzaStart && now < pizzaEnd;

  return (
    <main style={{ background: "#fcfaf6", minHeight: "100vh", fontFamily: "Arial,sans-serif", color: "#30241d" }}>
      <header style={{ background: "white", padding: "22px max(5vw,20px)", borderBottom: "1px solid #eee" }}>
        <Link href="/" style={{ color: "#493329", textDecoration: "none", fontWeight: 700 }}>
          ← Kastélydomb Kávézó és Étterem
        </Link>
      </header>
      <section style={{ maxWidth: 1100, margin: "auto", padding: "clamp(32px,5vw,65px) 24px" }}>
        <p style={{ letterSpacing: 3, color: "#927343", fontWeight: 700 }}>KASTÉLYDOMB · VÁRPALOTA</p>
        <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(38px,5vw,64px)", margin: "12px 0" }}>Ajánlatok</h1>
        <p style={{ lineHeight: 1.7, maxWidth: 680 }}>Ismerje meg aktuális akcióinkat és szezonális ajánlatainkat!</p>

        {pizzaActive ? (
          <article style={{
            marginTop: 32, border: "1px solid #e7dac8", borderRadius: 20, background: "white",
            overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,400px),1fr))",
            boxShadow: "0 10px 32px #4933290b",
          }}>
            <div style={{ background: "#2c231e", display: "flex", alignItems: "center", overflow: "hidden" }}>
              <Image
                src="/images/pizzaakcio-hero.webp"
                alt="Kastélydomb pizzaakció – minden normál méretű pizza 2 800 Ft"
                width={1672}
                height={941}
                sizes="(max-width: 880px) calc(100vw - 48px), 520px"
                style={{ width: "100%", height: "auto", display: "block" }}
                priority
              />
            </div>
            <div style={{ padding: "clamp(22px,3vw,36px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
              <p style={{ color: "#a82522", fontWeight: 800, letterSpacing: 1.5, fontSize: 13, margin: "0 0 8px" }}>PIZZAAKCIÓ</p>
              <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(27px,3vw,36px)", lineHeight: 1.15, margin: "0 0 8px" }}>Minden normál méretű pizza</h2>
              <p style={{ display: "flex", alignItems: "baseline", gap: 8, color: "#a82522", fontWeight: 900, fontSize: "clamp(42px,5vw,56px)", lineHeight: 1.1, margin: "0 0 13px" }}>2 800 <span style={{ fontSize: "0.55em" }}>Ft</span></p>
              <p style={{ fontWeight: 700, lineHeight: 1.5, margin: "0 0 12px" }}>Az akció 2027. január 3., vasárnapig érvényes.</p>
              <p style={{ lineHeight: 1.65, margin: "0 0 8px" }}>Válasszon 20 féle pizzánk közül! Kiszállítással, helyben fogyasztva vagy elvitelre is.</p>
              <p style={{ color: "#706157", fontSize: 14, lineHeight: 1.6, margin: "0 0 20px" }}>Az akció a normál méretű pizzákra vonatkozik. A családi pizzák árai változatlanok.</p>
              <Link href="/pizzaakcio" style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", gap: 12, minHeight: 48, background: "#a82522", color: "white", borderRadius: 40, padding: "14px 28px", textDecoration: "none", fontWeight: 700 }}>
                Megnézem <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ) : (
          <div style={{ marginTop: 32, border: "1px solid #e7dac8", borderRadius: 20, padding: 28, background: "white" }}>
            <p style={{ margin: "0 0 18px", lineHeight: 1.7 }}>Jelenleg nincs aktív időszakos ajánlatunk. Tekintse meg étlapunkat!</p>
            <Link href="/etlap" style={{ display: "inline-block", background: "#493329", color: "white", borderRadius: 40, padding: "14px 26px", textDecoration: "none", fontWeight: 700 }}>Étlap megtekintése</Link>
          </div>
        )}
      </section>
    </main>
  );
}
