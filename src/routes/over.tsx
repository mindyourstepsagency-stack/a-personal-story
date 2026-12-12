import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/over")({
  head: () => ({
    meta: [
      { title: "Over Nick Ravelingien — Health Coach" },
      { name: "description", content: "Het verhaal van Nick: van de Koninklijke Militaire School en zeven jaar als officier naar fulltime health coach." },
      { property: "og:title", content: "Over Nick Ravelingien" },
    ],
  }),
  component: Over,
});

const timeline = [
  { k: "Defensie", t: "Koninklijke Militaire School", d: "De basis: structuur, doorzettingsvermogen en leren leiden onder druk." },
  { k: "7 jaar", t: "Officier", d: "Verantwoordelijk voor mensen en missies. Ik zag hoe fitheid en energie bepalen wat je aankan." },
  { k: "De keuze", t: "Fulltime coaching", d: "Ik wilde die discipline inzetten voor iets persoonlijkers: mensen helpen hun gezondheid in handen te nemen." },
  { k: "Vandaag", t: "Health coach & ondernemer", d: "Met wellness evaluaties en bodyscans begeleid ik mensen naar meetbare, blijvende resultaten." },
];

function Over() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 pb-12 pt-16 md:pt-24">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Mijn verhaal</p>
        <h1 className="mt-5 text-5xl leading-tight text-forest md:text-6xl">Discipline is geen straf. Het is vrijheid.</h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Bij Defensie leerde ik dat je lichaam je belangrijkste uitrusting is. Wie goed eet, voldoende drinkt, slaapt en beweegt, houdt het langer vol — op missie én thuis. Die les neem ik mee in elke coaching.
        </p>
      </section>
      <section className="mx-auto max-w-4xl px-5 pb-24">
        <ol className="relative border-l border-border">
          {timeline.map((s) => (
            <li key={s.t} className="mb-12 ml-8">
              <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-accent" />
              <p className="text-xs font-medium uppercase tracking-widest text-primary">{s.k}</p>
              <h2 className="mt-1 text-2xl text-forest">{s.t}</h2>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl bg-secondary p-8">
          <h2 className="text-2xl text-forest">Waar ik voor sta</h2>
          <p className="mt-3 text-muted-foreground">
            Eerlijk advies, realistische doelen en opvolging die je vooruitgang zichtbaar maakt. Geen wondermiddelen, wel een plan dat bij jouw leven past.
          </p>
          <Link to="/contact" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">
            Laten we kennismaken
          </Link>
        </div>
      </section>
    </>
  );
}
