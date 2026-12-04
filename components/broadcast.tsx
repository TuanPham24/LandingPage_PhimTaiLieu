import Image from "next/image";
import { Award, Tv } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, broadcast } from "@/lib/content";
import { ButtonLink, Container, Eyebrow } from "./ui";

/** S08 · Chuyên sâu privilege — the chance to air on VTV Nam Bộ. */
export function Broadcast() {
  const main = broadcast.photo;
  return (
    <section id="phat-song" aria-labelledby="broadcast-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[560px] rounded-full bg-primary/20 blur-[140px]" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div data-reveal>
            <Eyebrow tone="dark">{broadcast.eyebrow}</Eyebrow>
            <h2 id="broadcast-title" className="mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold">
              {broadcast.title}
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-secondary-muted">{broadcast.body}</p>

            <ul className="mt-8 space-y-3">
              <li className="flex items-start gap-3 rounded-card bg-white/[0.06] p-4 ring-1 ring-white/10">
                <span className="live-dot mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-strong">
                  <Tv aria-hidden className="size-4" />
                </span>
                <span className="text-[0.9375rem] leading-relaxed">Phát sóng chính thức trên kênh VTV Nam Bộ cho tác phẩm xuất sắc đạt tiêu chuẩn chất lượng.</span>
              </li>
              <li className="flex items-start gap-3 rounded-card bg-white/[0.06] p-4 ring-1 ring-white/10">
                <span className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-strong">
                  <Award aria-hidden className="size-4" />
                </span>
                <span className="text-[0.9375rem] leading-relaxed">{broadcast.closing}</span>
              </li>
            </ul>

            <ButtonLink href={REGISTER_ANCHOR} arrow className="mt-8">
              {CTA_LABEL}
            </ButtonLink>
          </div>

          <figure data-reveal className="relative">
            <div className="film-strip rounded-t-card" aria-hidden />
            <Image
              src={main.src}
              alt={main.alt}
              width={main.w}
              height={main.h}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block aspect-video h-auto w-full object-cover"
            />
            <div className="film-strip rounded-b-card" aria-hidden />
          </figure>
        </div>
      </Container>
    </section>
  );
}
