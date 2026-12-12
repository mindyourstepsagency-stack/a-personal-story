import { createFileRoute } from "@tanstack/react-router";
import { INSTAGRAM, LINKEDIN } from "@/components/site/layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nick Ravelingien" },
      { name: "description", content: "Plan een vrijblijvende kennismaking of een gratis wellness evaluatie met Nick." },
      { property: "og:title", content: "Contact — Nick Ravelingien" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Contact</p>
      <h1 className="mt-5 text-5xl text-forest md:text-6xl">Kennismaken of je gratis evaluatie boeken</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Stuur me een bericht met je doel — afslanken, meer spiermassa, meer energie of een gezondere levensstijl. Ik plan dan samen met jou een gratis wellness evaluatie, online of fysiek.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary">
          <p className="text-sm text-muted-foreground">Instagram</p>
          <p className="mt-1 font-display text-2xl text-forest">@nickr87coach</p>
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary">
          <p className="text-sm text-muted-foreground">LinkedIn</p>
          <p className="mt-1 font-display text-2xl text-forest">Nick Ravelingien</p>
        </a>
      </div>
    </section>
  );
}
