import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { profile, projectBySlug, badgeById } from "@/data/content";
import { playCurtain } from "@/lib/curtain";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" />
      <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" />
    </svg>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  tone?: "glass" | "soft" | "solid" | "invert";
  size?: "md" | "lg";
  external?: boolean;
  download?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  icon?: "right" | "up" | "down";
};

/** The rounded link with a circled arrow used all over the page. */
export function Pill({ href, children, tone = "soft", size = "md", external, download, onClick, icon = "right" }: PillProps) {
  const Icon = icon === "up" ? ArrowUpRight : icon === "down" ? ArrowDown : ArrowRight;
  return (
    <a
      href={href}
      className={`pill pill--${tone} pill--${size}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download } : {})}
      {...(onClick ? { onClick } : {})}
    >
      <span className="pill__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="pill__icon" aria-hidden="true">
        <Icon size={13} strokeWidth={2} />
      </span>
    </a>
  );
}

type LinkClick = { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; button: number; preventDefault: () => void };
const plainClick = (e: LinkClick) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0);

/** Opens a case study behind the page-change cover. */
export function useOpenProject() {
  const navigate = useNavigate();
  return (slug: string, e?: LinkClick) => {
    if (e) {
      if (!plainClick(e)) return;
      e.preventDefault();
    }
    playCurtain({
      kicker: "Case study",
      label: projectBySlug(slug)?.title ?? "Case study",
      run: () => navigate({ to: "/projects/$slug", params: { slug } }),
    });
  };
}

/** Goes back to the case-study list on the home page behind the same cover. */
export function useBackToWork() {
  const navigate = useNavigate();
  return (e: LinkClick) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    playCurtain({ kicker: profile.name, label: "All case studies", run: () => navigate({ to: "/", hash: "work" }) });
  };
}

/** Opens a badge page behind the same page-change cover. */
export function useOpenBadge() {
  const navigate = useNavigate();
  return (id: string, e?: LinkClick) => {
    if (e) {
      if (!plainClick(e)) return;
      e.preventDefault();
    }
    playCurtain({
      kicker: "Badge",
      label: badgeById(id)?.title ?? "Badge",
      run: () => navigate({ to: "/badges/$id", params: { id } }),
    });
  };
}

/** Returns to the badges block on the home page. */
export function useBackToBadges() {
  const navigate = useNavigate();
  return (e: LinkClick) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    playCurtain({ kicker: profile.name, label: "Badges & Certifications", run: () => navigate({ to: "/", hash: "badges" }) });
  };
}

/** Same look as Pill, for a case-study page inside the site. */
export function ProjectPill({
  slug,
  children,
  tone = "soft",
  size = "md",
  block = false,
}: {
  slug: string;
  children: ReactNode;
  tone?: PillProps["tone"];
  size?: PillProps["size"];
  block?: boolean;
}) {
  const open = useOpenProject();
  return (
    <Link to="/projects/$slug" params={{ slug }} className={`pill pill--${tone} pill--${size}${block ? " pill--block" : ""}`} onClick={(e) => open(slug, e)}>
      <span className="pill__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {block ? null : (
        <span className="pill__icon" aria-hidden="true">
          <ArrowRight size={13} strokeWidth={2} />
        </span>
      )}
    </Link>
  );
}
