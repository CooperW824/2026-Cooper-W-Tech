import Image from "next/image"
import HorizontalSeperator from "./seperators"

export function Hero() {
  return (
    <div className="flex  w-full flex-col items-center" id="top">
      <section
        className="relative flex h-[66lvh] w-full items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <Image
          src="/hero_image.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Vignette overlay — darker at edges/center-focus, transparent enough
          at the very center to let the image breathe, but text sits on top
          with its own scrim for guaranteed contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.85) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto px-6 text-center text-white">
          <p className="mb-2 text-xl font-medium tracking-wide text-white/80 sm:text-2xl">
            It&rsquo;s Nice To Meet You, My Name Is:
          </p>
          <h1 className="text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl">
            COOPER WERNER
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-xl md:text-2xl">
            I am a Hardware Engineer, Software Engineer, and lifelong learner
            with a strong work ethic, an unyielding attention to detail, and a
            passion for designing the next generation of computing technology.
          </p>
        </div>
      </section>
      <div className="container mt-8 px-4">
        <p className="text-3xl">
          I've worked across the full stack, from PCB design and embedded
          firmware to userspace applications.
        </p>
        <p className="mt-6 text-3xl">
          I'll be joining Keysight as an Embedded Systems Engineer, starting July 2027. I'll be working on embedded systems for the next generation of test & measurement equipment.
        </p>
        <HorizontalSeperator classname="" />
      </div>
    </div>
  )
}
