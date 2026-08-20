import About from "@/components/about"
import { Hero } from "@/components/hero"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex flex-col items-center">
      <div className="h-16"></div>
      <Hero />
      <About />
    </div>
  )
}
