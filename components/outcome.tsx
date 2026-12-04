import Image from "next/image";
import { basicOutcome } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S06 · Basic course outcome — production stages as film frames. */
export function Outcome() {
  return (
    <section id="ket-qua-co-ban" aria-labelledby="outcome-title" className="bg-secondary-strong pb-20 text-white lg:pb-28">
      <div className="film-strip" aria-hidden />
      <Container className="pt-16 lg:pt-24">
        <SectionHeading id="outcome-title" tone="dark" eyebrow={basicOutcome.eyebrow} title={basicOutcome.title} lead={basicOutcome.body} className="max-w-3xl" />

        <ol className="mt-12 grid gap-4 sm:grid-cols-3">
          {basicOutcome.photos.map((p, i) => (
            <li key={p.src} data-reveal>
              <figure>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/3] h-auto w-full rounded-card object-cover ring-1 ring-white/10"
                />
                <figcaption className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-2xl font-bold text-primary-on-dark">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-semibold">{p.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
