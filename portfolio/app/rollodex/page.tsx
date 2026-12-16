import ImageDetails from "@/components/ImageDetails";
import Notes from "@/components/Notes";
import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rollodex | Jason Zachariah",
  description:
    "Rollodex case study by Jason Zachariah: a universal acronym directory for the Ministry of Education and Ontario Public Service.",
  alternates: { canonical: "https://jasonzachariah.github.io/rollodex" },
  openGraph: {
    title: "Rollodex | Jason Zachariah",
    description:
      "Rollodex case study by Jason Zachariah: a universal acronym directory for the Ministry of Education and Ontario Public Service.",
    url: "https://jasonzachariah.github.io/rollodex",
    siteName: "Jason Zachariah",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rollodex | Jason Zachariah",
    description:
      "Rollodex case study by Jason Zachariah: a universal acronym directory for the Ministry of Education and Ontario Public Service.",
    images: ["https://jasonzachariah.github.io/images/home/openGraph.png"],
  },
};

export default function Page() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="transition-main">
        <section className="container project-with-sidebar">
          <Sidebar anchorLinks={["Context", "Solution","Research","Testing", "Impact" ,"Conclusion"]} />

          <div id="project-content" className="project-content mt-4 flex w-full flex-col gap-16">
            <div className="child flex flex-col gap-4">
              <img
                className="image2 greyborder full aspect-16/9 object-contain"
                src="/images/rollodex/rollodex_header.png"
                alt="Rollodex header"
              />
              <div className="flex flex-col gap-2 full">
                <h1>Rollodex</h1>
                <h2>A universal acronym directory for the Ministry of Education</h2>
              </div>
              <div className="flex flex-col gap-4" id="context">
                <p className="header !mb-0">Context</p>
                <div className="flex flex-col gap-4 content-width">
                  <p className="quote-lg">
                    The Communication Branch of the Ministry of Education needed one way to update and use acronyms,
                    because scattered lists were leaving staff with siloed, inconsistent information.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:justify-between full [&_p]:!mb-0">
                <div>
                  <p>
                    <b>Team:</b>
                  </p>
                  <p>Digital Communication Branch (Ministry of Education)</p>
                </div>
                <div>
                  <p>
                    <b>Timeline:</b>
                  </p>
                  <p>9 weeks (June 2026 - August 2026)</p>
                </div>
                <div>
                  <p>
                    <b>Tools & Skills:</b>
                  </p>
                  <p>User Research, Design Engineering, Supabase, React+Vite</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4" id="problem">
              <p className="header !mb-0">Problem</p>
              <div className="flex flex-col gap-8">
                <div className="section-copy">
                  <h3>Scattered lists of acronyms were leaving staff with siloed, inconsistent information</h3>
                   
                  <p>
                    The branch I worked in had an issue within our workflow: the information we needed to use was scattered across multiple sources, making it difficult to find the correct acronyms for our work. This was a problem because it was time-consuming and frustrating for staff to have to search through multiple sources to find the correct information, and to properly publish goverment communications.
                  </p>
                 
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/pastversions.png"
                  alt="Past versions of Rollodex"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4" id="solution">
              <p className="header !mb-0">Solution</p>
              <div className="flex flex-col gap-8">
                <div className="section-copy">
                  <h3>
                    Rollodex is a single, searchable directory that standardizes how acronyms are updated and used
                    across the Ministry of Education
                  </h3>
                 
                </div>
                <ImageDetails
                  className="!py-0"
                  title="Find any acronym in seconds"
                  description={
                    <>
                      Instead of scrolling a dense list, staff can search by acronym, full name, tags or description.
                      <br /><br />
                      Results update instantly and can be sorted, so the answer is usually the first card on the screen.
                    </>
                  }
                  image="/images/rollodex/rollodex_filter.gif"
                />
                <ImageDetails
                  className="!py-0"
                  title="Narrow results to what matters"
                  description={
                    <p>
                      Filters for ministry or division, language, and cloud or local acronyms cut hundreds of results down
                      to a handful.
                      <br /><br />
                      Bookmarks let people keep the acronyms they use every day one click away.
                    </p>
                  }
                  image="/images/rollodex/rollodex_options.gif"
                />
                <ImageDetails
                  className="!py-0"
                  title="Save and share acronyms for in-office use"
                  description={
                    <>
                      Each acronym has its own page with a definition, division, language and tags.
                      <br /><br />
                      Staff can copy the full name straight into a document, or save the entry as a PDF, replacing the
                      old glossary that was always out of date.
                    </>
                  }
                  image="/images/rollodex/rollodex_download.gif"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4" id="research">
              <p className="header !mb-0">Testing</p>
              <div className="flex flex-col gap-8">
                <div className="section-copy">
                  <h3>Auditing existing acronym planners</h3>
                  <p>
                    Before diving into the solution, we looked at pre-existing solutions that existed in the ministry,
                    such as a PDF glossary, an internal list, or personal &quot;vibe-coded&quot; trackers.
                    <br /><br />
                    From these, we broke down where the solutions overlapped and what areas were missing.
                  </p>
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/rollodex_audit.png"
                  alt="Three past solutions for acronym management: an internal list, a vibe-coded tracker and a PDF glossary"
                />
                <div className="flex flex-col gap-4 [&_p]:!mb-0">
                  <p>From this breakdown, we broke the major issues into 3 major pain points:</p>
                  <Notes
                    items={[
                      "Existing methods lacked a way to stay up to date and accurate",
                      "Information was scattered across multiple sources, making it difficult to find and use",
                      "Personal trackers lacked security and could be leaked to unauthorized users",
                    ]}
                  />
                  <p>
                    This analysis revealed that current methods did not address the needs of the Communication Branch,
                    so a new solution was needed.
                  </p>
                </div>
                <p className="header !mb-0" id="testing">Testing</p>
                <div className="section-copy">
                  <h3>Creating a secure platform that allowed for live updates to be made by authorized users</h3>
                  <p>
                    One of the major points with existing systems of acronym management was that they were not
                    updatable, causing outdated PDFs to be shared that were not accurate, leading to confusion and more
                    work for staff.
                    <br /><br />
                    Vibe-coded trackers solved the issue of live updates, but the databases used were not secure,
                    meaning that the data could be leaked to unauthorized users and therefore couldn&apos;t be used for
                    official purposes. These vibe-coded trackers also existed as standalone tools for users, meaning
                    that they were not integrated into the existing systems and therefore were not as easy to use for a
                    wide range of users.
                  </p>
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/rollodex_safety.png"
                  alt="Safety features of Rollodex"
                />
                <p>
                  To address these issues, Rollodex was created with two main components: a public-facing directory that
                  allows for the searching and viewing of acronyms, and an admin panel that allows for the updating of
                  the database by authorized users. This allowed for both the Rollodex and admin panel to be password
                  protected, meaning that only authorized users could access the system, leaving only official users to
                  edit the database.
               
                </p>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/rollodex_admindiagram.png"
                  alt="Diagram of the admin panel and how it works"
                />
                <p>By having two separate components, we were able to address the needs of the Communication Branch, while also ensuring that the data was secure and only accessible to authorized users. Using links, instead of a standalone tool, allowed for the Rollodex to be easily integrated into the existing systems, and for the admin panel to be easily accessible to authorized users.</p>
                <div className="section-copy">
                  <h3>Breaking down acronyms into categories for easier searching</h3>
                  <p>
                    One strategy that was used to test the filtering capabilities was a quick co-design session, where
                    I gathered members of the branch and tested out how they personally &quot;filtered&quot; for acronyms they
                    needed to use in their work.
                  </p>
                  
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/rollodex_codesign.png"
                  alt="Co-design session with branch acronyms"
                />
                <p>
                  From this, we were able to break down the filtering capabilities into 3 major categories:
                  
                  <br /><br />
                  <Notes
                    items={[
                      "Ministry/branch",
                      "Language",
                      "Name of the acronym",
                    ]}
                  />
                  We also added a &quot;bookmark&quot; feature, so users could keep the acronyms they use most often one
                  click away.
                </p>
                <div className="section-copy">
                  <h3>Using live testing to merge feedback and integrate changes</h3>
                  <p>
                    Due to time constraints, and the worry of the project being &quot;left in the dust&quot; by the next
                    person, I decided to put test versions of Rollodex live on Cloudflare Pages and ask colleagues to use
                    them in their day-to-day work.
                     <br /><br />
                    This allowed us to get feedback as they did, and we could use that feedback to shape the design
                    between versions.
                  </p>
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/cloudfare_test.png"
                  alt="Cloudflare deployment serving the live version and two test versions of Rollodex"
                />
               {/* <div className="section-copy">
                  <h3>Writing documentation for the next developer</h3>
                  <p>
                    Since I only had the 2 months to work on the project, I wrote documentation at three levels: how to
                    use Rollodex, how to run the admin dashboard, and how to keep developing it. This gave the team a clear handoff, so the next person could pick the work up instead of starting from scratch.
                  </p>
                </div>
                */}
              </div>
            </div>

            <div className="flex flex-col gap-4" id="impact">
              <p className="header !mb-0">Impact</p>
              <div className="flex flex-col gap-8">
                <div className="section-copy">
                  <h3>The impact of Rollodex</h3>
                  <p>
                    Although still in its early stages, Rollodex has already made a significant impact on the
                    Communication Branch, being used by developers and content creators to find the correct acronyms for
                    their work.
                    <br /><br />
                    During my time working on the project, Rollodex was able to fill the gap of outdated PDFs and provide
                    a secure and up-to-date way to find the correct acronyms for their work. The feedback that meant the
                    most came unprompted, in messages from colleagues after launch:
                  </p>
                </div>
                <img
                  className="greyborder full aspect-16/9 object-contain"
                  src="/images/rollodex/rollodex_comments.png"
                  alt="Messages from OPS colleagues praising Rollodex after launch"
                />
                <div className="flex flex-col gap-4">
                  <p className="header !mb-0" id="conclusion">Conclusion</p>
                  <div className="section-copy">
                    <h3>Conclusion</h3>
                    <p>
                      This project was my first time leading a project from ideation to development. While still a small
                      project, it was a great learning experience to go beyond the product and also understand how
                      Rollodex fit within the existing systems of the Communication Branch, and how it could be
                      integrated into those systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="header-border"></div>
            <div className="flex flex-col md:flex-row justify-between gap-4 full">
              <a href="/wizParser" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">PREVIOUS: </p>
                <h3>Wiz Parser</h3>
              </a>
              <a href="/handbook" className="pagelink px-2 py-1">
                <p className="header whitespace-nowrap">NEXT: </p>
                <h3>DESNbook</h3>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
