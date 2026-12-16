import Notes from "@/components/Notes";
import Sidebar from "@/components/Sidebar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wiz Parser | Jason Zachariah",
  description:
    "Wiz Parser case study by Jason Zachariah: a design system and UX overhaul that helps developers build consistent UI for an edtech teaching platform.",
  alternates: { canonical: "https://jasonzachariah.github.io/wizParser" },
  openGraph: {
    title: "Wiz Parser | Jason Zachariah",
    description:
      "Wiz Parser case study by Jason Zachariah: a design system and UX overhaul that helps developers build consistent UI for an edtech teaching platform.",
    url: "https://jasonzachariah.github.io/wizParser",
    siteName: "Jason Zachariah",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wiz Parser | Jason Zachariah",
    description:
      "Wiz Parser case study by Jason Zachariah: a design system and UX overhaul that helps developers build consistent UI for an edtech teaching platform.",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
  },
};

export default function Page() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="transition-main">
        <section className="container project-with-sidebar">
          <Sidebar anchorLinks={["Context", "Challenge", "Solution", "Final Products", "Reflection"]} />

          <div id="project-content" className="project-content mt-4 flex w-full flex-col gap-16">
            <div className="child flex flex-col gap-4">
              <img className="image2 greyborder full aspect-16/9 object-contain" src="/images/wizparser/Header.gif" alt="Wiz Parser header" />
              <div className="flex flex-col gap-2 full">
                <h1>Wiz Parser</h1>
                <h2>A design system to reduce developers&apos; headaches.</h2>
              </div>
              <div className="flex flex-col gap-4" id="context">
                <p className="header !mb-0">Context</p>
                <div className="flex flex-col gap-4 content-width">
                  <p className="quote-lg">
                    Wiz Parser, an online teaching platform, used AI-generated elements that were then copied and pasted
                    into the codebase, creating a lot of inconsistency and bugs in the codebase, and a lot of time was
                    spent on reprompting the AI to generate new elements.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:justify-between full [&_p]:!mb-0">
                <div>
                  <p>
                    <b>Team:</b>
                  </p>
                  <p>1 Web Designer, 1 Front-end Developer</p>
                </div>
                <div>
                  <p>
                    <b>Timeline:</b>
                  </p>
                  <p>8 weeks</p>
                </div>
                <div>
                  <p>
                    <b>Tools & Skills:</b>
                  </p>
                  <p>Figma, User Research, User Testing, JSON File Systems</p>
                </div>
              </div>
            </div>

            <div className="space-y-4" id="challenge">
              <p className="header">Challenge</p>
              <div className="important-bg space-y-8">
                <div className="space-y-4">
                  <p className="caption-lg">HMW statement</p>
                  <h2>
                    How might we create a design system that allows developers to move to a whole other way of designing
                    elements?
                  </h2>
                  <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/wizparser/Inconsistencies.png"
                  alt="Visual inconsistencies across Wiz Parser elements"
                />
                </div>
                <Notes
                  items={[
                    {
                      title: "Create better handoff communication",
                      text: "There existed no system in place for developers to create new elements, instead trying to replicate what the previous developer had done with no context.",
                    },
                    {
                      title: "Inconsistent Designs",
                      text: "Without a proper system for creating elements in Wiz Parser, the platform lacked visual and interaction consistency.",
                    },
                    {
                      title: "Time Constraints",
                      text: "Due to the time constraints of the developers, I had to work quickly and efficiently to create a design system that would be easy to use and understand.",
                    },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-4" id="solution">
              <p className="header">Solution</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>Perfecting handoff</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        Previously, we had hourly check-ups, which caused a disconnect in the design process.
                        <br /><br />
                        However, due to our short time span, both the developer and I had to change how we were
                        communicating.
                        <br /><br />
                        We switched to Loom, enabling real-time visual updates without interrupting our workflow.
                      </p>
                    </div>
                  </div>
                
                <img
                  className="greyborder my-4 full aspect-16/9 object-contain"
                  src="/images/wizparser/wizparse_FigmaNotes.png"
                  alt="Figma notes prepared for developer handoff"
                />
                
                  <div className="section-copy">
                    <h3>A clearer development process</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        From this, we were able to create a design strategy that would allow for a more efficient and
                        effective design process:
                      </p>
                    </div>
                  </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="blank-bg">
                    <div className="caption-lg">Past Development Process</div>
                    <div className="space-y-4 h-full">
                      <p>1. Developer would go and make a new element from scratch without any context or guidance.</p>
                      <div className="header-border" />
                      <p>
                        2. Developers would try to figure out how to implement the element in the codebase from the
                        previous developer&apos;s code.
                      </p>
                      <div className="header-border" />
                      <p>
                        3. Most of production time would be spent on bug fixing and making sure the element is working
                        in the existing code space.
                      </p>
                      <div className="header-border" />
                      <p>
                        4. The final element would be added, despite not matching the quality of the rest of the
                        codebase.
                      </p>
                    </div>
                  </div>
                  <div className="solution-bg">
                    <div className="caption-lg">New Development Process</div>
                    <div className="space-y-4 h-full">
                      <p>
                        1. Developers start by looking at the Wiz Parser design system, and see how they can use the
                        components to create a new element.
                      </p>
                      <div className="header-border" />
                      <p>
                        2. Developers have direct comments and instructions in the Figma file to help them implement the
                        element in the codebase, outlining typography, spacing, and breakpoints.
                      </p>
                      <div className="header-border" />
                      <p>
                        3. Developers can easily scale and onboard new team members with the design system and
                        documentation.
                      </p>
                      <div className="header-border" />
                      <p>
                        4. The final element would be added, matching the quality of the rest of the codebase, creating
                        a more consistent and maintainable codebase.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Carousel opts={{ loop: true }} className="w-full">
                <CarouselContent className="ml-0">
                  <CarouselItem className="pl-0 basis-full">
                    <div className="flex w-full flex-col gap-4 py-4">
                      <h3>Typography</h3>
                      <img
                        className="greyborder block w-full h-auto"
                        src="/images/wizparser/Typography.png"
                        alt="Typography"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-0 basis-full">
                    <div className="flex w-full flex-col gap-4 py-4">
                      <h3>Colours</h3>
                      <img
                        className="greyborder block w-full h-auto"
                        src="/images/wizparser/Colours.png"
                        alt="Colours"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-0 basis-full">
                    <div className="flex w-full flex-col gap-4 py-4">
                      <h3>Spacing</h3>
                      <img
                        className="greyborder block w-full h-auto"
                        src="/images/wizparser/Sizing_Guidlines.png"
                        alt="Spacing"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="left-0 top-auto bottom-4 translate-y-0" />
                <CarouselNext className="left-10 top-auto bottom-4 translate-y-0" />
              </Carousel>
            </div>

            <div className="space-y-4" id="final-products">
              <p className="header">Final Products</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>A whole new way of designing elements</h3>
                    <div className="section-copy-body space-y-4">
                      <p>Here are a few of the deliverables created for the final Wiz Parser:</p>
                    </div>
                  </div>
                
               
                <p className="caption-sm">Desktop and Mobile Breakpoints</p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 full">
                  <div className="space-y-2">
                    <video className="greyborder full aspect-16/9 object-contain" preload="auto" autoPlay loop muted playsInline>
                      <source src="/images/wizparser/Light_Dark.mp4" type="video/mp4" />
                    </video>
                    <p className="caption-sm">Light and Dark Mode Toggle</p>
                  </div>
                  <div className="space-y-2">
                    <video className="greyborder full aspect-16/9 object-contain" preload="auto" autoPlay loop muted playsInline>
                      <source src="/images/wizparser/Drop-Down-Question.mp4" type="video/mp4" />
                    </video>
                    <p className="caption-sm">Drop-Down Question Interaction</p>
                  </div>
                  <div className="space-y-2">
                    <video className="greyborder full aspect-16/9 object-contain" preload="auto" autoPlay loop muted playsInline>
                      <source src="/images/wizparser/AI-Chat.mp4" type="video/mp4" />
                    </video>
                    <p className="caption-sm">AI Chat Functionality</p>
                  </div>
                  <div className="space-y-2">
                    <video className="greyborder full aspect-16/9 object-contain" preload="auto" autoPlay loop muted playsInline>
                      <source src="/images/wizparser/Copy_Text.mp4" type="video/mp4" />
                    </video>
                    <p className="caption-sm">Copy Text Feature</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4" id="reflection">
              <p className="header">Reflection</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy md:!flex-col">
                    <h3>What I learned</h3>
                    <div className="section-copy-body w-full space-y-4">
                      <p>
                        This project was a great learning experience for me.
                        <br /><br />
                        I was able to work with a team to create a design system that would be easy to use and understand.
                        <br /><br />
                        Here are a few of the things I learned:
                      </p>
                      <Notes
                        items={[
                          {
                            title: "1. Design Systems are Powerful",
                            text: "A good design system is more than just a set of guidelines. It's a tool that helps developers create consistent, efficient, and maintainable code.",
                          },
                          {
                            title: "2. Communicate Better, not More",
                            text: "By sitting down with the developers and understanding their workflow, I could see their needs and design for them.",
                          },
                          {
                            title: "3. Iterate Faster",
                            text: "In a small company, every decision counts. By developing a back and forth process with the developers, I was able to iterate faster and more efficiently.",
                          },
                        ]}
                      />
                    </div>
                  </div>
                
              </div>
            </div>

            <div className="header-border"></div>
            <div className="flex flex-col md:flex-row justify-between gap-4 full">
              <a href="/rollodex" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">PREVIOUS: </p>
                <h3>Rollodex</h3>
              </a>
              <a href="/wizedos" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">NEXT: </p>
                <h3>WizEdOS</h3>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
