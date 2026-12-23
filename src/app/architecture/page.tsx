import type { Metadata } from "next";
import { Explorer } from "./explorer";

export const metadata: Metadata = {
  title: "Architecture",
  description: "Explore the NineDeploy control plane, follow a Docker release through blue-green cutover and see how remote agents run workloads.",
  alternates: { canonical: "/architecture/" },
};

export default function ArchitecturePage() {
  return (
    <div className="site-container page-in pb-20">
      <div className="flex flex-wrap items-end justify-between gap-5 pt-10 pb-8 lg:pt-14">
        <h1 className="display text-[clamp(2.4rem,6vw,6.5rem)]">Architecture<span className="text-green">.</span></h1>
        <p className="max-w-[42ch] text-base text-muted lg:text-lg">
          Follow a deploy from the dashboard to a running container. Select any component to inspect its code.
        </p>
      </div>
      <Explorer />
    </div>
  );
}
