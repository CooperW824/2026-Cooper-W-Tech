// components/Projects.tsx

import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

type Project = {
  slug: string
  title: string
  tag?: string // e.g. "Research" — shown as a small label above the title
  image: string
  imageAlt: string
  description: string
  bullets: string[]
  lessonsLearned: string
  link?: {
    href: string
    label: string
  }
}

const PROJECTS: Project[] = [
  {
    slug: "project-aurora",
    title: "Project Aurora - Custom PCB Smartwatch",
    image: "/projects/project_aurora.png",
    imageAlt: "Project Aurora Prototype Board Schematic",
    description:
      "Project Aurora is a custom smartwatch that I designed from scratch. The watch face is a printed circuit board with a ring of 12 RGB LEDs, two buttons, and the electronics that run the watch. The time is displayed using the ring of LEDs, with red for the hour hand, green for the minute hand, and blue for the second hand. Aside from just keeping time, Aurora is a compass, a thermometer, a step counter, and a flashlight, all on your wrist.",
    bullets: [
      "Architected a low-power PCB design, constraining total power draw to <2.5 mW through component-level power analysis.",
      "Engineered safe lithium-ion battery charging circuitry handling tight space and thermal constraints utilizing the BQ25185 linear battery charger from Texas Instruments.",
      "Implemented fast and efficient firmware written in C, minimizing interrupt latency for responsive performance.",
    ],
    lessonsLearned:
      "On the first hardware prototype I only included test pads for connecting a debugger. Having to solder debug probe wires to the prototype resulted in significant signal degradation issues preventing the debugger from connecting to the MCU. I learned that for prototyping future projects, development boards should always trade size for a proper debug header.",
  },
  {
    slug: "rpu-1-reliant",
    title: "RPU-1 Reliant: RPI's First Liquid Fueled Rocket Engine",
    image: "/projects/rocket_engine.png",
    imageAlt: "Electronics for RPU-1 mounted on the test stand. ",
    description:
      "Rensselaer Propulsion Unit 1 (RPU-1), nicknamed 'Reliant,' is RPI's first liquid fueled rocket engine, built entirely by RPI students as a part of the Rensselaer Spaceflight Society. This project is an interdisciplinary engineering project involving mechanical, aerospace, and electrical engineers, computer scientists, and physicists. I led electronics and software development for this project.",
    bullets: [
      "Led a team of 6 electrical and computer engineers in designing custom control hardware and software to ensure 100% reliability.",
      "Designed a custom PCB around an Arduino Mega 2560 to connect sensors, communications hardware, and control relays.",
      "Architected a communications protocol for reliable control of the engine from over 300 m (1000 ft) with command latency less than 30 ms.",
    ],
    lessonsLearned:
      "The solenoid valves we used to control fuel and oxidizer flow created highly inductive loads. This created transient voltages that damaged electronics. We learned lessons in component selection and the importance of transient voltage suppression diodes. We solved these challenges in RPU-2 by utilizing servo motors to create our own infinitely adjustable valves.",
  },
  {
    slug: "analog-walkie-talkie",
    title: "Fully Analog Walkie Talkie",
    image: "/projects/walkie_talkie.png",
    imageAlt:
      "Scope reading demonstrating how the transmitted frequency changes as the input voltage does.",
    description:
      "I built this project alongside my classmate, Zakki Suhu, as part of my ECSE-2010 Electric Circuits class. However, we were given no guidance on how to design or build the circuit. Our goal was to take audio from a small microphone, convert it to an FM radio signal, and then receive it on another breadboard, demodulate the signal and play it through a speaker.",
    bullets: [
      "Designed analog audio amplification and filtering circuitry, using LTSpice to verify the desired filtering and amplification effect.",
      "Assisted in troubleshooting circuit bugs using an oscilloscope and multimeter.",
      "Analyzed filter performance using an impedance network analyzer and compared against simulation data.",
    ],
    lessonsLearned:
      "We assembled our circuit on a breadboard which meant that we were forced to use components that could be inserted into a breadboard. Our limited options for parts meant that our carrier frequency was very low and our antenna was likely too short. This meant we were unable to get the radio transmission part working. We learned the importance of thorough part selection and the limitations of breadboard electronics.",
  },
  {
    slug: "lu-decomposition-research",
    title: "MPI and CUDA Algorithms for Large Dense Matrix LU Decomposition",
    tag: "Research",
    image: "/projects/mpi_cuda.png",
    imageAlt: "LU decomposition scaling performance plots",
    description:
      "This project was a paper that my friend Xenia Khusid and I wrote for our final project in CSCI-4320 Parallel Computing and Programming. We wrote four different methods for performing LU decomposition on dense random matrices. We ran each implementation on RPI's AiMOS supercomputer, performing a study analyzing the scaling performance of each implementation. We found that for matrices that could fit on a single GPU, the CUDA only approach was the fastest method.",
    bullets: [
      "Implemented MPI-only and MPI+CUDA implementations for computing LU decomposition.",
      "Utilized GDB to find memory corruption bugs and race conditions in our implementations.",
      "Authored a 9-page research paper describing our findings and presented to the parallel computing class.",
    ],
    lessonsLearned:
      "Race conditions and memory safety bugs came up constantly. Our implementations were written in C and C++ as required for MPI and CUDA. The LU decomposition algorithm requires constant communication between MPI ranks, requiring careful control over memory. From this experience we learned a lot about memory management best practices and how to debug memory corruption bugs and race conditions.",
    link: {
      href: "https://cooperw-downloads.s3.us-east-2.amazonaws.com/cooperw.tech/Werner_Khusid_Exploring_MPI_CUDA.pdf", // TODO: swap for real link
      label: "Link to Paper",
    },
  },
]

const first_research_project_index = PROJECTS.findIndex(
  (project) => project.tag && project.tag == "Research"
)

export default function Projects() {
  return (
    <div className="container flex flex-col items-center py-16 px-2">
      <h2 id="projects" className="text-4xl font-bold md:text-6xl lg:text-8xl">
        Projects
      </h2>

      <div className="mt-12 flex w-full max-w-5xl flex-col gap-20">
        {PROJECTS.map((project, i) => {
          const imageOnRight = i % 2 === 1

          return (
            <div
              key={project.slug}
              className={`flex flex-col gap-8 md:flex-row md:items-center ${
                imageOnRight ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="items-ceter flex w-full flex-col md:w-2/5">
                <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <p className="mt-2 text-sm font-semibold text-muted-foreground">
                  {project.imageAlt}
                </p>
              </div>

              {/* Content */}
              {i == first_research_project_index && <div id="research" />}

              <div className="md:w-3/5">
                {project.tag && (
                  <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                    {project.tag}
                  </span>
                )}
                <h3 className="mt-1 text-2xl font-bold md:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-3 list-outside list-disc space-y-1.5 pl-5 text-base">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <p className="mt-4 text-sm text-muted-foreground italic">
                  <span className="font-semibold not-italic">
                    Challenges Faced and Lessons Learned:
                  </span>{" "}
                  {project.lessonsLearned}
                </p>

                {project.link && (
                  <Link
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-lg font-medium text-primary hover:underline"
                  >
                    {project.link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
