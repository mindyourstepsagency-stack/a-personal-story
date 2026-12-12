import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nick Ravelingien — Health Coach in België" },
      { name: "description", content: "Van officier bij Defensie naar health coach. Ontdek je startpunt met een gratis wellness evaluatie." },
    ],
  }),
  component: Index,
});

const pillars = [
  { t: "Discipline", d: "Zeven jaar als officier leerden me dat kleine, vaste gewoontes het verschil maken." },
  { t: "Gezondheid", d: "Voeding, beweging, hydratatie en slaap — meetbaar opgevolgd, zonder extremen." },
  { t: "Vrijheid", d: "Meer energie in je dag, en ruimte om het leven te leiden dat je echt wil." },
];

const steps = [
  { n: "01", t: "Wellness evaluatie", d: "We bekijken je eetpatroon, hydratatie, levensstijl en doelen." },
  { n: "02", t: "Bodyscan", d: "Gewicht, vet- en vochtpercentage, spiermassa, rustmetabolisme en meer." },
  { n: "03", t: "Persoonlijk plan", d: "Een haalbaar traject op maat, met duidelijke mijlpalen." },
  { n: "04", t: "Opvolging", d: "Regelmatige metingen zodat je vooruitgang zwart op wit ziet." },
];

function Index() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:pt-28">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Health coach · België</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] text-forest md:text-7xl">
          Van het leger naar een leven met <em className="text-accent">meer energie</em>.
        </h1>
        <p className="mt-7 max-w-2xl text-lg text-muted-foreground">
          Ik ben Nick. Na zeven jaar als officier bij Defensie koos ik voor coaching. Vandaag help ik mensen gezonder, sterker en vrijer te leven — met dezelfde discipline, maar zonder de drill.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/wellness-evaluatie" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">
            Bereken jouw startpunt
          </Link>
          <Link to="/over" className="rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary">
            Lees mijn verhaal
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.t}>
              <h2 className="text-2xl text-forest">{p.t}</h2>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="max-w-2xl text-4xl text-forest md:text-5xl">Zo werken we samen</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-3xl text-accent">{s.n}</p>
              <h3 className="mt-4 text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center">
          <h2 className="text-4xl md:text-5xl">Eerst weten waar je staat</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-80">
            Vul je bodyscanwaarden in en zie meteen hoe je scoort. Daarna bespreken we samen wat haalbaar is.
          </p>
          <Link to="/contact" className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground hover:bg-accent/90">
            Plan een vrijblijvende kennismaking
          </Link>
        </div>
      </section>
    </>
  );
}
