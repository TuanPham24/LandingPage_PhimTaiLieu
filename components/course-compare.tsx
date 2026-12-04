import { REGISTER_ANCHOR, courses } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

/** S02 · Choose a course — Cơ bản vs Chuyên sâu side by side. */
export function CourseCompare() {
  return (
    <section id="chon-khoa" aria-labelledby="compare-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="compare-title" eyebrow="Chọn khóa học phù hợp" title={courses.title} />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {courses.items.map((c, i) => {
            const dark = i === 1;
            return (
              <article
                key={c.id}
                data-reveal
                aria-labelledby={`${c.id}-card`}
                className={cn(
                  "flex flex-col rounded-panel p-6 sm:p-8",
                  dark ? "bg-secondary-strong text-white" : "border border-line bg-surface-alt",
                )}
              >
                <p className="inline-flex w-fit rounded-md bg-primary-strong px-2.5 py-1 font-display text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-white">
                  {c.tag}
                </p>
                <h3 id={`${c.id}-card`} className="mt-4 font-display text-[1.625rem] font-bold uppercase leading-[1.3] sm:text-3xl">
                  {c.name}
                </h3>

                <dl className={cn("mt-6 flex-1 divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-line border-line")}>
                  {courses.rows.map((r) => (
                    <div key={r.key} className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                      <dt className={cn("text-[0.8125rem] font-semibold uppercase tracking-[0.08em]", dark ? "text-primary-on-dark" : "text-primary-strong")}>
                        {r.label}
                      </dt>
                      <dd className={cn("text-[1rem] leading-snug", r.key === "fee" && "font-display text-xl font-bold", dark ? "text-white" : "text-ink")}>
                        {c[r.key as keyof typeof c]}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ButtonLink href={`#${c.id}`} variant={dark ? "white" : "primary"} arrow className="mt-8 w-full sm:w-auto sm:self-start">
                  {c.cta}
                </ButtonLink>
              </article>
            );
          })}
        </div>

        <p data-reveal className="mx-auto mt-8 max-w-2xl text-center text-[0.9375rem] text-muted">
          {courses.note}{" "}
          <a href={REGISTER_ANCHOR} className="font-semibold text-primary-strong underline-offset-2 hover:underline">
            Đăng ký tư vấn →
          </a>
        </p>
      </Container>
    </section>
  );
}
