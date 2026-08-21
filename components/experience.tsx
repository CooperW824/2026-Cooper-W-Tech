
type ExperienceEntry = {
  company: string;
  role: string;
  dates: string;
  summary: string;
  bullets: string[];
  lessonsLearned: string;
};

const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Corning Incorporated - Advanced Optics",
    role: "Metrology Software Engineering Intern",
    dates: "May 2026 - July 2026",
    summary:
      "This summer I was responsible for managing the bring up of a new to the team laser spectrum analyzer (LSA) for an advanced metrology development program with stringent requirements for precision and accuracy.",
    bullets: [
      "Integrated the LSA into Corning's metrology software suite using Python and C++.",
      "Assembled an optical setup to test and characterize the behavior of the LSA, improving the accuracy of the LSA's wavelength and linewidth measurements by 20%.",
      "Developed software to isolate and eliminate error from the equipment and the test setup, improving measurement accuracy by 15%.",
      "Produced a 25-page research report containing all of the information I gathered about the LSA and presented it to the entire Advanced Optics Surface Finishing Development group.",
    ],
    lessonsLearned:
      "How to apply statistics and data analysis to identify, isolate, and eliminate sources of error in not only the equipment being tested, but also the test setup itself.",
  },
  {
    company: "Small Business Client",
    role: "Freelance Hardware Design Engineer",
    dates: "Nov. 2025 - May 2026",
    summary:
      "I was responsible for the printed circuit board (PCB) design on some of their prototypes for a new product line. I used KiCAD to design multiple four-layer PCBs utilizing STM32H7 microcontrollers, professional-grade audio analog-to-digital converters (ADCs) and 100BASE-T Ethernet connectivity with Power Over Ethernet (PoE) support.",
    bullets: [
      "Controlled trace impedances to meet 50Ω single-ended / 100Ω differential requirements for Ethernet.",
      "Routed the analog audio traces to avoid noise from power supplies and the environment.",
      "Designed DC-DC converter circuitry to convert the 48V PoE voltage to the 5V and 3.3V levels required by the audio amplifiers and microcontroller achieving 90%+ efficiency.",
      "Utilized LTSpice to simulate the audio amplification and filtering circuitry adding 6dB of headroom for the ADCs.",
      "Assisted in the board bring-up and with troubleshooting minor signal integrity issues.",
    ],
    lessonsLearned:
      "The typical application section on a datasheet is a typical application, but that's not necessarily your application. Datasheets have lots of information to help you but it can only help you if you read it rather than make assumptions based on the typical application.",
  },
  {
    company: "Corning Incorporated - Advanced Optics",
    role: "Metrology Software Engineering Intern",
    dates: "June 2025 - Aug. 2025",
    summary:
      "I worked on a number of smaller tasks for a couple different development projects relating to the interferometers used in measuring optics during fabrication.",
    bullets: [
      "Created a tool to perform automated repeatability and reproducibility tests on interferometers, improving measurement precision by 5%.",
      "Profiled existing metrology software to identify hotspots and optimize the performance of image processing algorithms used in measuring optics, reducing the time required to measure an optic by 50%.",
      "Implemented a PID controller to improve the alignment of the mirrors in an interferometer, improving interferometer accuracy by 10%.",
    ],
    lessonsLearned:
      "How optics are fabricated for applications like semiconductor manufacturing, and how to present technical work to non-technical audiences without understating it.",
  },
  {
    company: "Paraxial Technologies",
    role: "Software Engineering Intern",
    dates: "Apr. 2024 - Sep. 2024",
    summary:
      "I worked on developing image processing and machine learning algorithms for detecting lung cancer hotspots in CT scan data.",
    bullets: [
      "Utilized Python to create an automated testing framework for an internal lung nodule segmentation software.",
      "Utilized C++ and ITK to develop image processing filters that improved lung nodule segmentation by 15%.",
      "Demonstrated a federated-machine learning framework built on top of the Flower framework for training machine learning models across multiple servers.",
    ],
    lessonsLearned:
      "Writing software for medicine requires a strong attention to detail. When you remove that attention to detail, big problems can arise very quickly.",
  },
  {
    company: "TechSlice",
    role: "Software Engineering Intern",
    dates: "Aug. 2022 - Aug. 2023, after school + full time in summer",
    summary:
      "At TechSlice I worked on a little bit of everything from AWS resource management to front-end web design and development.",
    bullets: [
      "Architected a secure authentication platform using time-based two-factor authentication and WebAuthn passkeys.",
      "Authored terraform scripts to automatically manage AWS cloud resources.",
      "Developed data processing software using AWS Batch, DynamoDB, and AppSync for secure and efficient processing.",
    ],
    lessonsLearned:
      "Classes, Interfaces, and abstractions exist for a reason. Using them creates cleaner, more maintainable code that can stay in production for longer.",
  },
];

export default function Experience() {
  return (
    <div className="container flex flex-col items-center py-8 px-4">
      <h2
        id="experience"
        className="text-4xl font-bold md:text-6xl lg:text-8xl text-center"
      >
        Professional Experience
      </h2>

      <div className="mt-12 w-full max-w-4xl">
        {EXPERIENCE.map((entry, i) => (
          <div key={`${entry.company}-${entry.dates}`} className="relative flex gap-6">
            {/* Timeline rail */}
            <div className="flex flex-col items-center">
              <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-primary bg-background" />
              {i < EXPERIENCE.length - 1 && (
                <div className="w-px flex-1 bg-border" />
              )}
            </div>

            {/* Content */}
            <div className="pb-12">
              <p className="text-base font-medium text-muted-foreground">
                {entry.dates}
              </p>
              <h3 className="mt-1 text-2xl font-bold md:text-2xl">
                {entry.company}
              </h3>
              <p className="text-xl font-semibold text-primary">
                {entry.role}
              </p>

              <p className="mt-3 text-base leading-relaxed">
                {entry.summary}
              </p>

              <ul className="mt-3 list-outside list-disc space-y-1.5 pl-5 text-base">
                {entry.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>

              <p className="mt-4 text-sm italic text-muted-foreground">
                <span className="font-semibold not-italic">
                  Lessons Learned:
                </span>{" "}
                {entry.lessonsLearned}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}