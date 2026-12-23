import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { picture, profile, projectBySlug, projects } from "@/data/content";
import { Pill, ProjectPill, useBackToWork } from "@/components/site/Bits";
import { Rise, Words } from "@/components/site/Reveal";
import { Closing } from "@/components/site/Sections";
import { SiteNav } from "@/components/site/SiteNav";
import { SmoothScroll } from "@/components/site/SmoothScroll";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Case study — ${profile.name}` }] };
    const title = `${loaderData.title} — ${profile.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Missing() {
  const { slug } = Route.useParams();
  return (
    <div className="site">
      <SiteNav home={false} />
      <main className="case case--empty" data-nav="light">
        <span className="tag">Missing page</span>
        <h1 className="h-display">That case study is not here.</h1>
        <p className="lede">Nothing is filed under “{slug}”.</p>
        <Link to="/" hash="work" className="case__back"><ArrowLeft size={14} /> Back to all case studies</Link>
      </main>
    </div>
  );
}

function Failed({ error }: ErrorComponentProps) {
  console.error(error);
  const message = error instanceof Error ? error.message : "Something went wrong on our end.";
  return (
    <div className="site">
      <main className="case case--empty" data-nav="light">
        <h1 className="h-display">This page didn't load.</h1>
        <p className="lede">{message}</p>
        <Link to="/" className="case__back"><ArrowLeft size={14} /> Back home</Link>
      </main>
    </div>
  );
}

function CaseStudy() {
  const project = Route.useLoaderData();
  const more = projects.filter((p) => p.id !== project.id);
  const back = useBackToWork();
  return (
    <div className="site">
      <SmoothScroll />
      <SiteNav home={false} />
      <main className="case" data-nav="light">
        <header className="case__head">
          <Link to="/" hash="work" className="case__back" onClick={back}><ArrowLeft size={14} /> Back to all case studies</Link>
          <span className="tag">Case study · {project.category}</span>
          <Words as="h1" className="h-display" text={project.title} />
          <p className="case__meta">{project.meta}</p>
          <Rise as="p" className="lede" delay={200}>{project.description}</Rise>
          <Rise className="case__actions" delay={300}>
            {project.githubUrl ? <Pill href={project.githubUrl} tone="solid" external icon="up">View on GitHub</Pill> : null}
            {project.liveUrl ? <Pill href={project.liveUrl} external icon="up">Live demo</Pill> : null}
          </Rise>
        </header>

        <Rise className="flow">
          {project.flow.map((f, i) => (
            <div className="flow__step" key={f}>
              <span>0{i + 1}</span>
              <b>{f}</b>
            </div>
          ))}
        </Rise>

        <div className="shots">
          {project.gallery.map((g, i) => (
            <Rise as="figure" className={`shot ${i === 0 ? "shot--wide" : ""}`} key={g.src}>
              <div className="shot__frame">
                <img src={picture(g.src)} alt={g.caption} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
              </div>
              <figcaption>
                <b>{g.caption}</b>
                <span>{g.note}</span>
              </figcaption>
            </Rise>
          ))}
        </div>

        <div className="rule" />
        <div className="duo">
          <div className="duo__head">
            <Words as="h2" className="h-statement" text={"The story\nbehind it."} />
            <ul className="tags">
              {project.techStack.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>
          <div className="prose">
            {project.paragraphs.map((p, i) => (
              <Rise as="p" key={i}>{p}</Rise>
            ))}
          </div>
        </div>

        <div className="rule rule--gap" />
        <div className="duo">
          <div className="duo__head">
            <Words as="h2" className="h-statement" text={"What it\nshows."} />
          </div>
          <ol className="path">
            {project.highlights.map((h, i) => (
              <Rise as="li" key={h} delay={i * 50}>
                <span className="path__n">0{i + 1}</span>
                <div><h3>{h}</h3></div>
              </Rise>
            ))}
          </ol>
        </div>

        <Rise className="sql">
          <p className="sql__label">{project.sqlLabel}</p>
          <pre tabIndex={0}><code>{project.sql}</code></pre>
        </Rise>

        {more.length > 0 ? (
          <>
            <div className="rule rule--gap" />
            <div className="duo">
              <div className="duo__head">
                <Words as="h2" className="h-statement" text={"More case\nstudies."} />
              </div>
              <div className="rows">
                {more.map((m) => (
                  <div className="rows__item" key={m.id}>
                    <div className="rows__head">
                      <div>
                        <h3>{m.title}</h3>
                        <p>{m.description}</p>
                      </div>
                    </div>
                    <ProjectPill slug={m.id}>Read case study</ProjectPill>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </main>
      <Closing home={false} />
    </div>
  );
}
