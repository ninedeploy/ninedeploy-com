import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CopyCommand } from "@/components/copy-command";
import { GitHubIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { DeploymentArt } from "./deployment-art";

export function Hero() {
  return (
    <section className="launch-hero relative isolate overflow-hidden">
      <div className="site-container hero-shell">
        <div className="launch-copy">
          <a href={`/changelog/${site.version}/`} className="release-link rise">
            <span>v{site.version}</span> Release notes <ChevronRight size={14} />
          </a>
          <h1 className="display launch-title" aria-label="Ship like you mean it.">
            <span><span className="rise-line">Ship like{" "}</span></span>
            <span><span className="rise-line" style={{ animationDelay: "110ms" }}>you <em>mean it.</em></span></span>
          </h1>
          <div className="rise" style={{ animationDelay: "200ms" }}>
            <p className="launch-description">
              Push a branch and deploy to your own server. NineDeploy handles builds, HTTPS, databases and zero-downtime rollouts.
            </p>
            <div className="launch-actions">
              <Link href="/docs/installation" className="launch-primary">Get started <ArrowRight size={18} /></Link>
              <a href={site.github} target="_blank" rel="noreferrer"><GitHubIcon className="size-[18px]" /> View on GitHub</a>
            </div>
            <CopyCommand command={site.install} className="launch-command" />
          </div>
        </div>
        <DeploymentArt />
      </div>
    </section>
  );
}
