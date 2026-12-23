import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { badgeById, badges, picture, profile } from "@/data/content";
import { Pill, useBackToBadges } from "@/components/site/Bits";
import { Rise, Words } from "@/components/site/Reveal";
import { Closing } from "@/components/site/Sections";
import { SiteNav } from "@/components/site/SiteNav";
import { SmoothScroll } from "@/components/site/SmoothScroll";

export const Route = createFileRoute("/badges/$id")({
  loader: ({ params }) => {
    const badge = badgeById(params.id);
    if (!badge) throw notFound();
    return badge;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Badge — ${profile.name}` }] };
    return {
      meta: [
        { title: `${loaderData.title} — ${profile.name}` },
        { name: "description", content: loaderData.description },
      ],
    };
  },
  component: BadgePage,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Missing() {
  const { id } = Route.useParams();
  return (
    <div className="site">
      <SiteNav home={false} />
      <main className="case case--empty" data-nav="light">
        <span className="tag">Missing page</span>
        <h1 className="h-display">That badge is not here.</h1>
        <p className="lede">Nothing is filed under “{id}”.</p>
        <Link to="/" hash="badges" className="case__back">
          <ArrowLeft size={14} /> Back to badges
        </Link>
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
        <Link to="/" className="case__back">
          <ArrowLeft size={14} /> Back home
        </Link>
      </main>
    </div>
  );
}

function BadgePage() {
  const badge = Route.useLoaderData();
  const more = badges.filter((b) => b.id !== badge.id);
  const back = useBackToBadges();

  return (
    <div className="site">
      <SmoothScroll />
      <SiteNav home={false} />
      <main className="case" data-nav="light">
        <header className="case__head">
          <Link to="/" hash="badges" className="case__back" onClick={back}>
            <ArrowLeft size={14} /> Back to badges
          </Link>
          <span className="tag">Badge · {badge.date}</span>
          <Words as="h1" className="h-display" text={badge.title} />
          <p className="case__meta">{badge.meta}</p>
          <Rise as="p" className="lede" delay={200}>
            {badge.description}
          </Rise>
          <Rise className="case__actions" delay={300}>
            {badge.githubUrl ? (
              <Pill href={badge.githubUrl} tone="solid" external icon="up">
                GitHub notes
              </Pill>
            ) : null}
            {badge.verifyUrl ? (
              <Pill href={badge.verifyUrl} external icon="up">
                Verify
              </Pill>
            ) : null}
          </Rise>
        </header>

        <div className="shots">
          <Rise as="figure" className="shot shot--badge">
            <div className="shot__frame shot__frame--badge">
              <img src={picture(badge.image)} alt={`${badge.title} badge`} />
            </div>
            <figcaption>
              <b>Official badge</b>
              <span>Issued {badge.date}</span>
            </figcaption>
          </Rise>
          <Rise as="figure" className="shot" delay={80}>
            <div className="shot__frame">
              <img src={picture(badge.certificate)} alt={`Certificate for ${badge.title}`} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <b>Certificate preview</b>
              <span>Issued to {profile.name}</span>
            </figcaption>
          </Rise>
        </div>

        <div className="rule" />
        <div className="duo">
          <div className="duo__head">
            <Words as="h2" className="h-statement" text={"Date and\nskills."} />
            <p className="fine">{badge.date}</p>
            <ul className="tags">
              {badge.techStack.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="prose">
            {badge.paragraphs.map((p, i) => (
              <Rise as="p" key={i}>
                {p}
              </Rise>
            ))}
            <dl className="badge-metrics">
              {badge.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="rule rule--gap" />
        <div className="duo">
          <div className="duo__head">
            <Words as="h2" className="h-statement" text={"What it\nshows."} />
          </div>
          <ol className="path">
            {badge.highlights.map((h, i) => (
              <Rise as="li" key={h} delay={i * 50}>
                <span className="path__n">0{i + 1}</span>
                <div>
                  <h3>{h}</h3>
                </div>
              </Rise>
            ))}
          </ol>
        </div>

        {more.length > 0 ? (
          <>
            <div className="rule rule--gap" />
            <div className="duo">
              <div className="duo__head">
                <Words as="h2" className="h-statement" text={"More\nbadges."} />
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
                    <Link to="/badges/$id" params={{ id: m.id }} className="pill pill--soft pill--md">
                      <span className="pill__label">
                        <span>View badge</span>
                        <span aria-hidden="true">View badge</span>
                      </span>
                    </Link>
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
