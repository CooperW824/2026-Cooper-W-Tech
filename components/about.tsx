import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="container flex flex-col items-center mt-8" >
      <h2  className="text-4xl font-bold md:text-6xl lg:text-8xl">
        About Me
      </h2>

      <div className="container px-2 mt-4 flex flex-col gap-8 lg:flex-row">
        {/* Headshot */}
        <div className="relative mx-auto min-w-340px aspect-3/4 w-2/3 shrink-0 sm:w-1/2 xl:mx-0 md:w-1/3 xl:w-1/5">
          <Image
            src="/Cooper_Werner_Headshot.jpg"
            alt="Picture of Cooper Werner"
            fill
            sizes="(max-width: 768px) 66vw, 20vw"
            className="rounded-md object-cover"
          />
        </div>

        {/* Bio + Education + Leadership */}
        <div className="lg:w-2/3">
          <p className="text-lg">
            From when I first learned to code at 8, to installing Linux for the
            first time at 14, to teaching printed circuit board (PCB) design at
            20, I have always been passionate about computing and its
            applications in aerospace, medicine, research, and entertainment. I
            am currently pursuing my Master of Science in Electrical Engineering
            with a concentration in microprocessors and computer hardware
            design. I am looking to contribute to making more powerful and
            efficient computing equipment.
          </p>

          <h3 className="mt-4 text-2xl font-bold">Education</h3>
          <ul className="list-outside pl-4 list-disc">
            <li className="list-item">
              <div>
                <p>
                  M.S Electrical Engineering, Concentration: Microprocessors and
                  Computer Hardware Design
                </p>
                <p>Rensselaer Polytechnic Institute, Anticipated: May 2027</p>
              </div>
            </li>
            <hr className="my-2"></hr>
            <li className="list-item">
              <div>
                <p>B.S. Computer Science, Concentration: Systems & Software</p>
                <p>Rensselaer Polytechnic Institute, Graduated May 2026</p>
              </div>
            </li>
          </ul>

          <h3 className="mt-4 text-2xl font-bold">Leadership</h3>
          <ul className="list-inside list-disc space-y-3">
            <li>
              Rensselaer Spaceflight Society - Electronics and Software Lead
              (Jan. 2024 - Jan. 2026)
              <ul className="ml-6 list-outside list-[circle]">
                <li>
                  Led electronics and software for rocket engines, rovers, and
                  cubesats; taught PCB design to 100+ students.
                </li>
              </ul>
            </li>

            <li>
              IEEE - Graduate Student Member (May 2026 - Present)
              <ul className="ml-6 list-outside list-[circle]">
                <li>
                  Presented information on computer architecture and Linux
                  fundamentals to a group of over 20 students.
                </li>
              </ul>
            </li>

            <li>
              HackRPI - Director of Technology (Sept. 2023 - Jan. 2025)
              <ul className="ml-6 list-outside list-[circle]">
                <li>
                  Led a 10-person team and orchestrated a 65% reduction in
                  website hosting costs via a migration to Amazon Web Services
                  (AWS).
                </li>
              </ul>
            </li>

            <li>
              Scouting America - Eagle Scout: Earned Apr. 2021
              <ul className="ml-6 list-outside list-[circle]">
                <li>
                  Led a group of 30+ volunteers and raised over $1600 to rebuild
                  trail stairs; served 3 terms as senior patrol leader.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
