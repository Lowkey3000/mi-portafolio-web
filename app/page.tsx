import Navbar from "@/components/stark/Navbar"
import Hero from "@/components/stark/Hero"
import Projects from "@/components/stark/Projects"
import Skills from "@/components/stark/Skills"
import Experience from "@/components/stark/Experience"
import Contact from "@/components/stark/Contact"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  )
}