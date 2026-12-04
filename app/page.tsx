import { Broadcast } from "@/components/broadcast";
import { CourseCompare } from "@/components/course-compare";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Instructors } from "@/components/instructors";
import { MobileCta } from "@/components/mobile-cta";
import { Outcome } from "@/components/outcome";
import { Program } from "@/components/program";
import { Reasons } from "@/components/reasons";
import { Register } from "@/components/register";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { advancedProgram, basicProgram } from "@/lib/content";

/**
 * Section order follows the client script "LandingPage_KhoaHoc_PhimTaiLieu_CoBan_ChuyenSau" (S01–S12).
 * S11 (thank-you page) is the Google Form's confirmation message — text in `thankYou` (lib/content.ts).
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">
        {/* S01 */}
        <Hero />
        {/* S02 */}
        <CourseCompare />
        {/* S03 */}
        <Reasons />
        {/* S04 */}
        <Instructors />
        {/* S05 */}
        <Program data={basicProgram} />
        {/* S06 */}
        <Outcome />
        {/* S07 */}
        <Program data={advancedProgram} dark />
        {/* S08 */}
        <Broadcast />
        {/* S09 */}
        <Faq />
        {/* S10 */}
        <Register />
      </main>
      {/* S12 */}
      <SiteFooter />
      <MobileCta />
      <Reveal />
    </>
  );
}
