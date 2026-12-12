import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  bmi, bmiStatus, bmr, fatStatus, metabolicAgeStatus, visceralStatus, waterNeedLiters, waterStatus,
  type Sex, type Status,
} from "@/lib/wellness";

export const Route = createFileRoute("/wellness-evaluatie")({
  head: () => ({
    meta: [
      { title: "Gratis wellness evaluatie & bodyscan — Nick Ravelingien" },
      { name: "description", content: "Vul je bodyscanwaarden in en zie meteen je BMI, vetpercentage, vochtpercentage, rustmetabolisme en metabolische leeftijd." },
      { property: "og:title", content: "Gratis wellness evaluatie" },
    ],
  }),
  component: Wellness,
});

const statusStyle: Record<Status, { dot: string; label: string }> = {
  goed: { dot: "bg-status-good", label: "Goed" },
  "let-op": { dot: "bg-status-warn", label: "Let op" },
  aandacht: { dot: "bg-status-bad", label: "Aandacht" },
};

function Field({ label, unit, value, onChange }: { label: string; unit: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="mt-1 flex items-center rounded-lg border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
        <input type="number" step="0.1" value={Number.isFinite(value) ? value : ""} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full min-w-0 bg-transparent px-3 py-2 outline-hidden" />
        <span className="shrink-0 pr-3 text-sm text-muted-foreground">{unit}</span>
      </div>
    </label>
  );
}

function Tile({ title, value, unit, status, note }: { title: string; value: string; unit?: string; status?: Status; note: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        {status && (
          <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium">
            <span className={`h-2.5 w-2.5 rounded-full ${statusStyle[status].dot}`} />
            {statusStyle[status].label}
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-4xl text-forest">
        {value}
        {unit && <span className="ml-1 text-base text-muted-foreground">{unit}</span>}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function Wellness() {
  const [sex, setSex] = useState<Sex>("man");
  const [age, setAge] = useState(24);
  const [height, setHeight] = useState(190);
  const [weight, setWeight] = useState(75.4);
  const [fat, setFat] = useState(17.1);
  const [water, setWater] = useState(55.1);
  const [muscle, setMuscle] = useState(58.6);
  const [metAge, setMetAge] = useState(20);
  const [visceral, setVisceral] = useState(2.5);

  const b = bmi(weight, height);
  const rest = bmr(weight, height, age, sex);
  const ok = [weight, height, age].every((n) => Number.isFinite(n) && n > 0);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Wellness evaluatie</p>
      <h1 className="mt-5 max-w-3xl text-5xl text-forest md:text-6xl">Hoe sta jij ervoor?</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        Dit zijn dezelfde waarden die we meten tijdens een gratis evaluatie met bodyscan. Heb je al een scan? Vul je cijfers in. De ingevulde getallen zijn voorbeeldwaarden.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="space-y-4 rounded-2xl bg-secondary p-6">
          <div className="grid grid-cols-2 gap-2">
            {(["man", "vrouw"] as const).map((s) => (
              <button key={s} onClick={() => setSex(s)} className={`rounded-lg py-2 text-sm font-medium capitalize ${sex === s ? "bg-primary text-primary-foreground" : "bg-background"}`}>
                {s}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Leeftijd" unit="jaar" value={age} onChange={setAge} />
            <Field label="Lengte" unit="cm" value={height} onChange={setHeight} />
            <Field label="Gewicht" unit="kg" value={weight} onChange={setWeight} />
            <Field label="Vetpercentage" unit="%" value={fat} onChange={setFat} />
            <Field label="Vochtpercentage" unit="%" value={water} onChange={setWater} />
            <Field label="Spiermassa" unit="kg" value={muscle} onChange={setMuscle} />
            <Field label="Metab. leeftijd" unit="jaar" value={metAge} onChange={setMetAge} />
            <Field label="Visceraal vet" unit="" value={visceral} onChange={setVisceral} />
          </div>
        </div>

        {ok ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Tile title="BMI" value={b.toFixed(1)} status={bmiStatus(b)} note="Gezond bereik: 18,5 – 25" />
            <Tile title="Vetpercentage" value={fat.toFixed(1)} unit="%" status={fatStatus(fat, sex)} note={sex === "man" ? "Richtwaarde man: 8 – 20%" : "Richtwaarde vrouw: 21 – 33%"} />
            <Tile title="Vochtpercentage" value={water.toFixed(1)} unit="%" status={waterStatus(water, sex)} note={sex === "man" ? "Richtwaarde man: 50 – 65%" : "Richtwaarde vrouw: 45 – 60%"} />
            <Tile title="Spiermassa" value={muscle.toFixed(1)} unit="kg" note={`${((muscle / weight) * 100).toFixed(0)}% van je lichaamsgewicht`} />
            <Tile title="Metabolische leeftijd" value={String(metAge)} unit="jaar" status={metabolicAgeStatus(metAge, age)} note="Liefst gelijk aan of lager dan je echte leeftijd" />
            <Tile title="Visceraal vet" value={visceral.toFixed(1)} status={visceralStatus(visceral)} note="Gezond niveau: 1 – 12" />
            <Tile title="Rustmetabolisme" value={String(rest)} unit="kcal" note="Geschat volgens Mifflin-St Jeor; je scan geeft een gemeten waarde" />
            <Tile title="Water per dag" value={waterNeedLiters(weight).toFixed(1)} unit="liter" note="Richtlijn: ±33 ml per kg lichaamsgewicht" />
          </div>
        ) : (
          <p className="text-muted-foreground">Vul leeftijd, lengte en gewicht in om je resultaten te zien.</p>
        )}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest p-8 text-forest-foreground md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl">Boek je gratis wellness evaluatie</h2>
          <p className="mt-2 max-w-xl opacity-80">Een volledige bodyscan plus een gesprek over je eetpatroon, hydratatie en doelen. Vrijblijvend.</p>
        </div>
        <Link to="/contact" className="shrink-0 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground hover:bg-accent/90">
          Evaluatie aanvragen
        </Link>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Deze resultaten zijn indicaties en geen medische diagnose.</p>
    </section>
  );
}
