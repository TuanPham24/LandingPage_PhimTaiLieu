import { ClipboardList, ExternalLink, Globe, Mail, Phone } from "lucide-react";
import { REGISTRATION_FORM_URL, contact, register } from "@/lib/content";
import { FacebookIcon } from "./icons";
import { Container, Eyebrow } from "./ui";

/** S10 · Registration. The Google Form opens in a new tab; until its link arrives, visitors are sent to the hotline. */
export function Register() {
  return (
    <section id="dang-ky" aria-labelledby="register-title" className="relative isolate overflow-hidden bg-secondary py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[560px] rounded-full bg-primary/25 blur-[140px]" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Summary + direct contact */}
          <div data-reveal className="lg:sticky lg:top-[calc(var(--top-h)+2rem)]">
            <Eyebrow tone="dark">Đăng ký tư vấn</Eyebrow>
            <h2 id="register-title" className="mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold">
              {register.title}
            </h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] text-secondary-muted">{register.sub}</p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[0.9375rem] font-semibold">Liên hệ trực tiếp</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {contact.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-white px-4 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-primary-container"
                  >
                    <Phone aria-hidden className="size-4 text-primary-strong" />
                    {p.label}
                  </a>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={contact.email.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-white/30 px-4 text-[0.9375rem] font-semibold transition-colors hover:border-white"
                >
                  <Mail aria-hidden className="size-4" />
                  {contact.email.label}
                </a>
                <a
                  href={contact.facebook.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-white/30 px-4 text-[0.9375rem] font-semibold transition-colors hover:border-white"
                >
                  <FacebookIcon className="size-4" />
                  {contact.facebook.label}
                </a>
                <a
                  href={contact.website.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-white/30 px-4 text-[0.9375rem] font-semibold transition-colors hover:border-white"
                >
                  <Globe aria-hidden className="size-4" />
                  {contact.website.label}
                </a>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div data-reveal className="rounded-panel bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-10">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary-container text-primary-strong">
              <ClipboardList aria-hidden className="size-7" />
            </span>
            <h3 className="mt-6 text-2xl font-bold">Để lại thông tin, nhận tư vấn khóa học</h3>
            <p className="mt-2 text-muted">Form đăng ký gồm:</p>
            <ul className="mt-4 space-y-2.5">
              {register.fields.map((f) => (
                <li key={f} className="flex gap-3 text-[0.9375rem] leading-snug">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-strong" />
                  {f}
                </li>
              ))}
            </ul>

            {REGISTRATION_FORM_URL ? (
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-btn bg-primary-strong px-6 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_-10px_rgb(169_77_13/0.55)] transition-colors hover:bg-primary-deep"
              >
                {register.button}
                <ExternalLink aria-hidden className="size-5" />
              </a>
            ) : (
              <a
                href={contact.phones[0].href}
                className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-btn bg-primary-strong px-6 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_-10px_rgb(169_77_13/0.55)] transition-colors hover:bg-primary-deep"
              >
                <Phone aria-hidden className="size-5" />
                Gọi {contact.phones[0].label} để đăng ký
              </a>
            )}
            <p className="mt-3 text-center text-[0.8125rem] text-muted">
              {register.privacy}
              {REGISTRATION_FORM_URL && " Form mở trong tab mới (Google Forms)."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
