import About from "@/components/about"
import Contact from "@/components/contact"
import Experience from "@/components/experience"
import { Hero } from "@/components/hero"
import Projects from "@/components/projects"
import HorizontalSeperator from "@/components/seperators"

export default function Page() {
  return (
    <div className="flex flex-col items-center">
      <div className="h-16"></div>
      <Hero />
      <About />
      <HorizontalSeperator classname="w-9/12" /> 
      <Experience />
      <HorizontalSeperator classname="w-9/12" />
      <Projects />
      <HorizontalSeperator classname="w-9/12" />
      <Contact />
    </div>
  )
}
