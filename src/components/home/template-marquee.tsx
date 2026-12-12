import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTemplate } from "@/lib/content";
import { site } from "@/lib/site";
import { TemplateIcon } from "@/components/templates/template-icon";
import { TemplateRail } from "./template-rail";

const showcase = [
  "n8n", "grafana", "wordpress", "ollama", "nextcloud", "gitlab-ce", "ghost", "directus",
  "vaultwarden", "gitea", "prometheus", "jellyfin", "home-assistant", "uptime-kuma", "pocketbase", "metabase",
];

export function TemplateMarquee() {
  const items = showcase.map(getTemplate).filter(t => t !== undefined);
  return (
    <section className="template-stream" aria-label="One-click apps">
      <div className="site-container">
        <Link href="/templates" className="stream-intro">
          <span><strong>{site.stats.templates}</strong> one-click apps</span>
          <ArrowUpRight size={17} />
        </Link>
        <TemplateRail>
          {[...items, ...items].map((t, i) => (
            <li key={i} aria-hidden={i >= items.length || undefined}>
              <Link href={`/templates/${t.id}`} tabIndex={i >= items.length ? -1 : undefined} prefetch={false}>
                <TemplateIcon t={t} className="size-6 shrink-0" />
                {t.name.replace(/ Community Edition$/, "")}
              </Link>
            </li>
          ))}
        </TemplateRail>
      </div>
    </section>
  );
}
