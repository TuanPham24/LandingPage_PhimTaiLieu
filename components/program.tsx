import { CalendarDays, Clock, Wallet } from "lucide-react";
import { REGISTER_ANCHOR, type Program as ProgramData } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

const factIcons = [Clock, CalendarDays, Wallet];

/** S05 / S07 · Course program — facts strip + 3 learning modules. `dark` renders the Chuyên sâu variant. */
export function Program({ data, dark = false }: { data: ProgramData; dark?: boolean }) {
  return (
    <section
      id={data.id}
      aria-labelledby={`${data.id}-title`}
      className={cn("py-20 lg:py-28", dark ? "bg-secondary text-white" : "bg-surface-alt")}
    >
      <Container>
        <SectionHeading id={`${data.id}-title`} tone={dark ? "dark" : "light"} eyebrow={data.eyebrow} title={data.title} lead={data.intro} className="max-w-3xl" />

        <ul data-reveal className="mt-8 flex flex-wrap gap-2">
          {data.facts.map((f, i) => {
            const Icon = factIcons[i];
            return (
              <li
                key={f}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.9375rem] font-semibold",
                  dark ? "bg-white/10 ring-1 ring-white/15" : "bg-white ring-1 ring-line",
                )}
              >
                <Icon aria-hidden className={cn("size-4", dark ? "text-primary-on-dark" : "text-primary-strong")} />
                {f}
              </li>
            );
          })}
        </ul>

        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {data.modules.map((m, i) => (
            <li
              key={m.title}
              data-reveal
              className={cn(
                "flex flex-col rounded-panel p-6 sm:p-7",
                dark ? "bg-secondary-strong ring-1 ring-white/10" : "border border-line bg-white",
              )}
            >
              <p className={cn("font-display text-[0.9375rem] font-semibold uppercase tracking-[0.1em]", dark ? "text-primary-on-dark" : "text-primary-strong")}>
                Học phần {i + 1}
              </p>
              <h3 className="mt-2 font-display text-[1.375rem] font-bold uppercase leading-[1.35]">{m.title}</h3>
              <ul className={cn("mt-5 space-y-3 border-t pt-5", dark ? "border-white/10" : "border-line")}>
                {m.points.map((pt) => (
                  <li key={pt} className={cn("flex gap-3 text-[0.9375rem] leading-snug", dark && "text-secondary-muted")}>
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href={REGISTER_ANCHOR} variant={dark ? "white" : "primary"} arrow>
            {data.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
