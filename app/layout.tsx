import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import { advancedProgram, basicProgram, contact, organizer, site } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Condensed display face for headlines — echoes the poster's title lettering. */
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// ⚑ Domain not supplied yet — set NEXT_PUBLIC_SITE_URL to the production domain before publishing.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Khóa đào tạo Phim tài liệu · Cơ bản & Chuyên sâu | VTV Nam Bộ · VTV College";
const description =
  "Học làm phim tài liệu theo phong cách điện ảnh trực tiếp cùng nhà báo, đạo diễn, biên kịch Nguyễn Đức Đệ (VTV Nam Bộ). Khóa Cơ bản 10 buổi, khóa Chuyên sâu 18 buổi, học thứ 7 và Chủ nhật; tác phẩm xuất sắc có cơ hội phát sóng trên VTV Nam Bộ.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "khóa học làm phim tài liệu",
    "học làm phim tài liệu",
    "phim tài liệu điện ảnh trực tiếp",
    "khóa học phim tài liệu TP.HCM",
    "Nguyễn Đức Đệ",
    "VTV Nam Bộ",
    "VTV College",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: organizer.name,
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/course/og-phim-tai-lieu.jpg",
        width: 1200,
        height: 630,
        alt: "Poster Khóa đào tạo Phim tài liệu cùng đạo diễn Nguyễn Đức Đệ — VTV Nam Bộ, VTV College",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/course/og-phim-tai-lieu.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1d1610",
  width: "device-width",
  initialScale: 1,
};

const provider = {
  "@type": "Organization",
  name: organizer.fullName,
  telephone: contact.phones[0].label,
  email: contact.email.label,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: site.name,
  itemListElement: [basicProgram, advancedProgram].map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: `${site.name} — ${p.title}`,
      description: `${p.intro} ${p.facts.join(" · ")}.`,
      inLanguage: "vi",
      // Venue and start date are given at consultation (script S09) — so no CourseInstance here.
      provider: { ...provider, address: { "@type": "PostalAddress", streetAddress: site.location, addressCountry: "VN" } },
    },
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs — content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
