import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, contact, navLinks, organizer, site } from "@/lib/content";
import { FacebookIcon } from "./icons";
import { OrganizerLogos } from "./organizer-logos";
import { Container } from "./ui";

/** S12 · Footer */
export function SiteFooter() {
  return (
    <footer className="bg-secondary-strong pb-28 text-white lg:pb-10">
      <div className="film-strip" aria-hidden />
      <Container className="pt-14">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.1fr]">
          <div>
            <OrganizerLogos />
            <p className="mt-6 max-w-sm font-bold uppercase leading-snug tracking-[0.02em]">{organizer.fullName}</p>
            <p className="mt-3 max-w-sm text-[0.9375rem] text-white/70">{site.tagline}</p>
            <a href={REGISTER_ANCHOR} className="mt-5 inline-flex min-h-11 items-center rounded-btn bg-primary-strong px-5 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-primary-deep">
              {CTA_LABEL}
            </a>
          </div>

          <nav aria-label="Liên kết chân trang">
            <h2 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/55">Khám phá</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.9375rem] text-white/85 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={REGISTER_ANCHOR} className="text-[0.9375rem] font-semibold text-primary-on-dark hover:text-white">
                  Đăng ký tư vấn
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/55">Liên hệ</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <span className="text-white/85">Địa chỉ liên hệ: {site.location}</span>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <span>
                  Điện thoại:{" "}
                  {contact.phones.map((p, i) => (
                    <span key={p.href}>
                      {i > 0 && " – "}
                      <a href={p.href} className="whitespace-nowrap hover:underline">
                        {p.label}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <a href={contact.email.href} className="hover:underline">
                  Email: {contact.email.label}
                </a>
              </li>
              <li className="flex gap-3">
                <FacebookIcon className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <a href={contact.facebook.href} target="_blank" rel="noopener" className="hover:underline">
                  Facebook: {contact.facebook.label}
                </a>
              </li>
              <li className="flex gap-3">
                <Globe aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <a href={contact.website.href} target="_blank" rel="noopener" className="hover:underline">
                  Website: {contact.website.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[0.8125rem] text-white/50 sm:flex-row sm:justify-between">
          <p>© 2026 {organizer.name}. Bảo lưu mọi quyền.</p>
          <a href={contact.facebook.href} target="_blank" rel="noopener" className="hover:text-white">
            facebook.com/hoccungvtv9
          </a>
        </div>
      </Container>
    </footer>
  );
}
