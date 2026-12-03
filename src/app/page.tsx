import { Navigation } from "./components/navigation";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Founders } from "./components/founders";
import { WhyFASLA } from "./components/why";
import { ComingSoon } from "./components/coming-soon";
import { FAQ } from "./components/faq";
import { Footer } from "./components/footer";
import { LanguageProvider } from "./components/language-context";

export { metadata } from "./metadata";

export default function HomePage() {
  return (
    <LanguageProvider>
      <Navigation />
      <Hero />
      <About />
      <Founders />
      <WhyFASLA />
      <ComingSoon />
      <FAQ />
      <Footer />
    </LanguageProvider>
  );
}
