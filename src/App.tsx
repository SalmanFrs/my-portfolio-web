import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { NotFound } from "./components/NotFound";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Snowfall } from "./components/Snowfall";
import { LazyMotion, MotionConfig, domMax } from "motion/react";

export function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-muted-foreground antialiased">
          <Snowfall />
          {pathname === "/" ? (
            <>
              <Navbar />
              <main className="flex-1">
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <Education />
                <Certificates />
                <Contact />
              </main>
              <Footer />
            </>
          ) : (
            <NotFound />
          )}
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
