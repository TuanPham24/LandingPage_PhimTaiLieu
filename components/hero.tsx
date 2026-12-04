import Image from "next/image";
import { CalendarDays, Clapperboard, Layers } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, hero, site } from "@/lib/content";
import { ButtonLink, Container, Eyebrow } from "./ui";

const highlightIcons = [Layers, CalendarDays, Clapperboard];

/** S01 · Hero — copy + the course poster framed as a film strip. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-primary/20 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-secondary/80 blur-[120px]" />

      <Container className="pb-16 pt-[calc(var(--top-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--top-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <p className="mt-6 inline-flex rounded-full bg-accent-gold/90 px-4 py-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-secondary">
              {site.tagline}
            </p>
            {/* Generous line height: stacked Vietnamese diacritics (Ể, Ữ, Ệ) need room above each line. */}
            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.25rem,1.5rem+3.4vw,4rem)] font-bold uppercase leading-[1.3] tracking-[-0.005em]"
            >
              Kể câu chuyện đời thực bằng <span className="text-primary">ngôn ngữ điện ảnh</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted">{hero.sub}</p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {hero.highlights.map((h, i) => {
                const Icon = highlightIcons[i];
                return (
                  <li
                    key={h}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-2 text-[0.875rem] font-semibold ring-1 ring-white/15"
                  >
                    <Icon aria-hidden className="size-4 text-primary-on-dark" />
                    {h}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#chon-khoa" variant="ghost-dark">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Key visual — the course poster (requested by the client 2026-12-04) */}
          <figure className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
            <div className="film-strip rounded-t-card" aria-hidden />
            <Image
              src="/images/course/poster-phim-tai-lieu.jpg"
              alt="Poster Khóa đào tạo Sản xuất Phim tài liệu của VTV Nam Bộ và VTV College, với chân dung đạo diễn Nguyễn Đức Đệ bên cuộn phim"
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1024px) 600px, (min-width: 640px) 640px, 100vw"
              className="block aspect-video h-auto w-full object-cover"
            />
            <div className="film-strip rounded-b-card" aria-hidden />
          </figure>
        </div>
      </Container>
    </section>
  );
}
