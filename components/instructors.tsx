import Image from "next/image";
import { Award, Quote } from "lucide-react";
import { instructor } from "@/lib/content";
import { Container, Eyebrow, cn } from "./ui";

const tilts = ["-rotate-2", "rotate-2 translate-y-3", "-rotate-1"];

/** S04 · Instructor — portrait, quote, awards and field-work photos. */
export function Instructors() {
  const p = instructor.photo;
  return (
    <section id="giang-vien" aria-labelledby="instructor-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Portrait card */}
          <div data-reveal className="lg:sticky lg:top-[calc(var(--top-h)+2rem)] lg:self-start">
            <figure className="overflow-hidden rounded-panel bg-secondary-strong text-white">
              <div className="relative aspect-[4/5]">
                <Image
                  src={p.src}
                  alt={`Chân dung ${instructor.role.toLowerCase()} ${instructor.name}`}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  style={{ objectPosition: p.pos }}
                  className="object-cover"
                />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-secondary-strong via-secondary-strong/60 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-primary-on-dark">{instructor.role}</p>
                  <p className="mt-1 font-display text-4xl font-bold uppercase leading-[1.3] sm:text-5xl">{instructor.name}</p>
                </figcaption>
              </div>
              <div className="flex items-center gap-4 border-t-4 border-primary bg-secondary-strong px-6 py-5 sm:px-7">
                <span className="font-display text-5xl font-bold leading-none text-primary">15</span>
                <span className="text-[0.9375rem] font-semibold uppercase leading-snug tracking-wide">
                  năm gắn bó với
                  <br />
                  phim tài liệu
                </span>
              </div>
            </figure>
          </div>

          {/* Bio + awards */}
          <div>
            <div data-reveal>
              <Eyebrow>Giảng viên</Eyebrow>
              <h2 id="instructor-title" className="mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold">
                {instructor.title}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
                <strong className="text-ink">
                  {instructor.role} {instructor.name}
                </strong>{" "}
                — {instructor.org} {instructor.years}.
              </p>
            </div>

            <blockquote data-reveal className="mt-8 rounded-card bg-surface-alt p-6 sm:p-7">
              <Quote aria-hidden className="size-7 text-primary" />
              <p className="mt-3 font-display text-[1.5rem] font-semibold leading-[1.45] text-ink sm:text-[1.75rem]">{instructor.quote}</p>
              <footer className="mt-3 text-[0.9375rem] text-muted">— {instructor.name}</footer>
            </blockquote>

            <div data-reveal className="mt-10">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-primary-strong">{instructor.awardsTitle}</h3>
              <ul className="mt-5 space-y-3.5">
                {instructor.awards.map((a) => (
                  <li key={a} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                    <Award aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tilted white-framed prints, as laid out in the instructor profile */}
            <ul data-reveal className="mt-10 grid grid-cols-3 gap-3 px-1 sm:gap-5" aria-label="Hình ảnh tác nghiệp">
              {instructor.photos.map((ph, i) => (
                <li key={ph.src} className={cn("bg-white p-1.5 shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-line sm:p-2", tilts[i])}>
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    width={ph.w}
                    height={ph.h}
                    sizes="(min-width: 1024px) 220px, 33vw"
                    className="aspect-[4/5] h-auto w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
