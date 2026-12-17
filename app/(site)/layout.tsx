import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { PageFade } from "@/components/PageFade";

/** Site layout: header, main content, back-to-top control and footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main">
        <PageFade>{children}</PageFade>
        <BackToTop />
      </main>
      <Footer />
    </>
  );
}
