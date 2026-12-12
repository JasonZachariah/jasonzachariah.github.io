import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import ImageDetails from "@/components/ImageDetails";
import Notes from "@/components/Notes";

export const metadata: Metadata = {
  title: "DESNbook | Jason Zachariah",
  description:
    "DESNbook case study by Jason Zachariah: an all-in-one dashboard concept that helps design students plan degrees, track requirements, and build schedules.",
  alternates: { canonical: "https://jasonzachariah.github.io/handbook" },
  openGraph: {
    title: "DESNbook | Jason Zachariah",
    description:
      "DESNbook case study by Jason Zachariah: an all-in-one dashboard concept that helps design students plan degrees, track requirements, and build schedules.",
    url: "https://jasonzachariah.github.io/handbook",
    siteName: "Jason Zachariah",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DESNbook | Jason Zachariah",
    description:
      "DESNbook case study by Jason Zachariah: an all-in-one dashboard concept that helps design students plan degrees, track requirements, and build schedules.",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
  },
};

export default function Page() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="transition-main">
        <section className="container project-with-sidebar">
          <Sidebar
            anchorLinks={["Context", "Initial Research", "Solution", "Ideation Process", "User Feedback", "Next Steps"]}
          />

          <div id="project-content" className="project-content mt-4 flex w-full flex-col gap-16">
            <div className="child flex flex-col gap-4">
              <div className="flex flex-col gap-2 full">
                <h1>DESNbook</h1>
                <h2>Concept for an all-in-one dashboard that allows design students to plan their degrees.</h2>
              </div>
              <video className="image2 greyborder full aspect-16/9 object-contain" preload="auto" autoPlay loop muted playsInline>
                <source src="/images/handbook/addandfilterfinal.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="flex flex-col gap-4 md:flex-row md:justify-between full [&_p]:!mb-0">
                <div>
                  <p>
                    <b>Team:</b>
                  </p>
                  <p>1 Designer</p>
                </div>
                <div>
                  <p>
                    <b>Timeline:</b>
                  </p>
                  <p>9 weeks (April-June 2025)</p>
                </div>
                <div>
                  <p>
                    <b>Tools & Skills:</b>
                  </p>
                  <p>Figma, Jitter, User Research, User Testing</p>
                </div>
              </div>
              <div className="flex flex-col gap-4" id="context">
                <p className="header !mb-0">Context</p>
                <div className="flex flex-col gap-4 content-width">
                  <p className="quote-lg">
                    Planning a DESN degree meant mapping a 120-credit program by hand, pulling requirements from several
                    places, and checking again and again that nothing was missing.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4" id="initial-research">
              <p className="header">Initial Research</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>
                      To understand the pain points of degree planning, I surveyed <b>15 current DESN students</b>.
                    </h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        This helped me understand their experiences when planning their degrees.
                        <br /><br />
                        I asked a mix of qualitative and quantitative questions to pinpoint what made course planning
                        difficult.
                      </p>
                      <p>Based on these interviews, here are the major pain points identified:</p>
                    </div>
                  </div>
                
                <div className="flex flex-col gap-4">
                  <div className="quote-solid">
                    <p className="caption-lg">
                      &ldquo;I had to pick my 2nd year courses and having to map out my picks for the next 2 years over
                      and over by hand to make sure I wasn&apos;t missing anything...&rdquo;
                    </p>
                    <p className="caption-sm">-DESN Student, when asked about course planning challenges.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="space-y-4 greyborder p-4">
                    <h2 className="important-text" style={{ justifyContent: "center" }}>
                      25%
                    </h2>
                    <p className="caption-sm">rely on third-party tools (Notion, Excel, etc.)</p>
                  </div>
                  <div className="space-y-4 greyborder p-4">
                    <h2 className="important-text" style={{ justifyContent: "center" }}>
                      <b>53%</b>
                    </h2>
                    <p className="caption-sm">had trouble keeping track of course requirements</p>
                  </div>
                  <div className="space-y-4 greyborder p-4">
                    <h2 className="important-text" style={{ justifyContent: "center" }}>
                      <b>46%</b>
                    </h2>
                    <p className="caption-sm">wished for more support when planning their degree.</p>
                  </div>
                  </div>
                </div>
              </div>

              <div className="important-bg space-y-8">
                <div className="space-y-4">
                  <p className="header">HMW STATEMENT</p>
                  <h2>
                    How do we make the process of planning out DESN student requirements a simplified, single
                    experience?
                  </h2>
                </div>
                <Notes
                  items={[
                    {
                      title: "Confusion over course requirements",
                      text: "The current design handbook lacks support for showing how courses affect the degree, leaving students lost when planning their degrees.",
                    },
                    {
                      title: "Planning your degree is tedious",
                      text: "The current process requires students to use multiple disconnected platforms to follow degree requirements, leading to a workflow prone to errors.",
                    },
                  ]}
                />
              </div>

              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>Competitor Analysis</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        I analyzed the three most common tools design students use to plan their degrees, focusing on
                        their strengths and weaknesses.
                        <br /><br />
                        While each app had one or two strong core features, none supported the full journey needed.
                        <br /><br />
                        This reinforced survey feedback about the frustration of switching between multiple platforms.
                      </p>
                    </div>
                  </div>
                
                <img
                  className="greyborder my-4 full"
                  src="/images/handbook/competitor.png"
                  alt="Competitor analysis of degree planning tools"
                />
              </div>
            </div>

            <div className="space-y-4" id="solution">
              <p className="header">Solution</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>One dashboard for all your course planning needs</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        A live digital planner that tracks DESN requirements, allowing students to manage course planning,
                        view potential schedules, and address any issues in one place.
                      </p>
                    </div>
                  </div>
                
              </div>
              <ImageDetails
                title="Clearer Course Requirements"
                description="An organized way to view course requirements, as well as how they affect your degree progress."
                image="/images/handbook/finalprereq.mp4"
              />
              <ImageDetails
                title="Adaptive Schedule Builder"
                description="Allows users to visualize potential schedules, with simple toggle buttons to add/remove courses from their timetable."
                image="/images/handbook/VSBfinal.mp4"
              />
              <ImageDetails
                title="Resolve course issues with one click."
                description="Instead of manually figuring out issues within a course, DESNbook shows scheduling errors or conflicts and offers a way to correct them, right in the dashboard sidebar."
                image="/images/handbook/sidebarfinal.mp4"
              />
            </div>

            <div className="space-y-4" id="ideation-process">
              <p className="header">Ideation Process</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>Re-evaluating the User Journey</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        The current design journey is made of three separate flows: one for checking degree
                        requirements, one for checking availability of courses, and one for plotting their timetables.
                        <br /><br />
                        This split-up system creates potential for miscommunication and a chance for students to fail to
                        maintain degree requirements.
                      </p>
                      <p>
                        To fix this, the new flow should let students move between each flow easily, keeping it one
                        experience and preventing user error.
                      </p>
                      <p>After finalizing this new system, I could now start designing the mid-fidelity screens.</p>
                    </div>
                  </div>
                
                <div className="flex flex-col gap-4 md:flex-row md:justify-between full">
                <img
                  className="greyborder my-4 full"
                  src="/images/handbook/currentjourney.png"
                  alt="Current fragmented course-planning journey"
                />
                <img
                  className="greyborder my-4 full"
                  src="/images/handbook/revisedjourney.png"
                  alt="Revised unified course-planning journey"
                />
              </div>
              </div>
            </div>

            <div className="space-y-4" id="user-feedback">
              <p className="header">User Feedback</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>Mid-Fidelity to High-Fidelity</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        Based on my research, I developed a mid-fidelity prototype that addressed the revised user
                        journey, consolidating all major flows into a single dashboard.
                        <br /><br />
                        The dashboard used a central sidebar system to allow users to navigate between their different
                        flows.
                      </p>
                    </div>
                  </div>
                
                <img
                  className="greyborder my-4 full"
                  src="/images/handbook/Wireframes.png"
                  alt="DESNbook mid-fidelity wireframes"
                />
                
                  <div className="section-copy">
                    <h3>Testing the prototype</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        To test the prototype, I asked <b>three design students who hadn&apos;t used the app</b> to:
                      </p>
                      <ol>
                        <li>
                          <p>
                            <b>Add a course to their first-year schedule.</b>
                          </p>
                        </li>
                        <li>
                          <p>
                            <b>Check which credits they still needed.</b>
                          </p>
                        </li>
                        <li>
                          <p>
                            <b>Create a timetable for one year.</b>
                          </p>
                        </li>
                      </ol>
                      <p>
                        Since these three flows were most important to students, my goal was to make them as simple and
                        intuitive as possible.
                      </p>
                      <p>Here are the insights gained from this testing:</p>
                    </div>
                  </div>
                
              </div>
              <ImageDetails
                title="Course Card Design"
                description={
                  <>
                    User testing showed that course cards lacked clarity and essential details, such as when a course was
                    offered.
                    <br /><br />
                    Based on feedback, I redesigned the cards with clearer organization and added labels to show which
                    requirements each course fulfills.
                  </>
                }
                image="/images/handbook/desnbookcard.png"
              />
              <ImageDetails
                title="Suggestion Sidebar"
                description={
                  <>
                    Users wanted the sidebar to be more functional.
                    <br /><br />
                    Early versions displayed only credit totals without actionable suggestions.
                    <br /><br />
                    The improved version includes recommendations and quick fixes students can apply with one click.
                  </>
                }
                image="/images/handbook/sidebarimage.png"
              />
            </div>

            <div className="space-y-4" id="next-steps">
              <p className="header">Next Steps</p>
              <div className="space-y-4 content-width">
                
                  <div className="section-copy">
                    <h3>Connection to Existing Platforms</h3>
                    <div className="section-copy-body space-y-4">
                      <p>
                        Since users wouldn&apos;t transition to a new platform immediately, a sync function with existing
                        systems would improve productivity.
                        <br /><br />
                        Making DESNbook the central hub for planning would speed up workflows and reduce human error when
                        cross-referencing resources.
                      </p>
                    </div>
                  </div>
                  <div className="section-copy">
                    <h3>Reflection</h3>
                    <div className="section-copy-body w-full space-y-4">
                      <Notes
                        items={[
                          {
                            title: "1. Don't Reinvent the Wheel",
                            text: "My early designs focused on aesthetics rather than usability.",
                          },
                          {
                            title: "2. Data with Human Empathy",
                            text: "By prioritizing user journeys and incorporating feedback from real students, the final product helps students navigate degree planning.",
                          },
                        ]}
                      />
                    </div>
                  </div>
                
              </div>
            </div>

            <div className="header-border"></div>
            <div className="flex flex-col md:flex-row justify-between gap-4 full">
              <a href="/wizedos" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">PREVIOUS: </p>
                <h3>WizEdOS</h3>
              </a>
              <a href="/octobud" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">NEXT: </p>
                <h3>Octobud</h3>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
