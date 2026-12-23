import { site } from "@/lib/site";

export type Shape = "screen" | "stack" | "disk" | "cube" | "core" | "check" | "route";
const server = "apps/server/src/";
function part(label: string, technology: string, shape: Shape, detail: string, files: string[]) {
  return { label, technology, shape, detail,
    files: files.map(file => file.startsWith("/") ? file.slice(1) : server + file) };
}

const chain = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]];
export const maps = [
  {
    name: "System", title: "System map", start: 3,
    summary: "One control plane coordinates deployments across local and remote hosts.",
    edges: [[0,3],[1,3],[2,3],[3,4],[3,5],[3,6]],
    parts: [
      part("Dashboard", "React · Vite", "screen", "The browser sends API requests to the panel. During a deploy, the UI can follow logs as the worker moves through each stage.", ["/apps/web/src/main.tsx","engine/logs.ts"]),
      part("CLI & SDK", "Commander · TypeScript", "screen", "A terminal command and an SDK call both reach the server API. Scripts can request a deployment while the server owns the queue and runtime lifecycle.", ["/apps/cli","/packages/sdk","modules/deploys.ts"]),
      part("MCP server", site.stats.mcpTools + " tools · stdio", "cube", "An AI client starts the MCP server over standard input and output. Each tool presents a structured operation that the client can invoke against the panel.", ["/packages/mcp","modules/api.ts"]),
      part("NineDeploy Core", "Fastify · Node.js", "core", "The API checks access and records deployment requests. A background worker picks up eligible jobs and runs the pipeline, so closing the dashboard won’t interrupt a build.", ["app.ts","modules/api.ts","plugins/worker.ts","engine/pipeline.ts"]),
      part("SQLite", "Drizzle · " + site.stats.tables + " tables", "disk", "Services describe what should run. Deployment rows track each attempt to make it happen. This file holds panel state, while managed databases store application data in their own volumes.", ["/packages/db/src/schema.ts","/packages/db/src/index.ts","engine/database.ts"]),
      part("Local runtime", "Docker · Compose · PM2", "stack", "The pipeline selects a builder for the service. Docker starts containers, Compose manages a project of related services and PM2 supervises processes directly on the host.", ["engine/builders/docker.ts","engine/builders/compose.ts","engine/builders/pm2.ts"]),
      part("Remote agents", "Agent mode · Typed operations", "route", "A second host runs NineDeploy in agent mode. The panel asks it to perform specific operations, while the host runs its containers and manages its own Traefik routes.", ["agentApp.ts","lib/agentClient.ts","engine/builders/remoteDocker.ts"]),
    ],
  },
  {
    name: "Deploy", title: "Blue-green deploy", start: 0,
    summary: "A Docker release takes traffic only after its readiness check passes.",
    edges: chain,
    parts: [
      part("Request", "Deploy API", "screen", "A deployment request identifies the service to release. The API records a new attempt so its status and logs can be followed independently of the HTTP request.", ["modules/deploys.ts","/packages/db/src/schema.ts"]),
      part("Queue", "SQLite · Worker", "disk", "The worker checks deployment freezes, approvals and configured CI gates. Once the job is eligible and a build slot is available, it hands control to the pipeline.", ["plugins/worker.ts","engine/buildSlots.ts"]),
      part("Build", "Docker builder", "stack", "For a source build, the pipeline prepares the repository and the builder produces an image. The previous container keeps handling requests during the build.", ["engine/pipeline.ts","engine/builders/docker.ts"]),
      part("Candidate", "Green · Docker", "cube", "The builder starts a new container with its own runtime ID. Both generations can now run side by side. The public route still points to blue.", ["engine/builders/docker.ts","engine/pipeline.ts"]),
      part("Readiness", "Health probe", "check", "The builder tests the candidate using the configured check, such as a TCP connection or strict HTTP probe. A failed check blocks the traffic switch.", ["engine/builders/docker.ts","engine/pipeline.ts"]),
      part("Cutover", "Traefik · HTTP / TLS", "route", "NineDeploy updates the dynamic route to point at green. If the proxy update fails, the pipeline retries before deciding how to recover.", ["engine/proxy.ts","engine/pipeline.ts"]),
      part("Drain blue", "Graceful shutdown", "stack", "Once the new route is acknowledged, the pipeline gives in-flight requests time to finish before stopping the old container. Green now serves the public endpoint.", ["engine/pipeline.ts","engine/builders/docker.ts"]),
    ],
  },
  {
    name: "Nodes", title: "Remote execution", start: 3,
    summary: "The panel directs the work. The selected node runs the app and routes traffic.",
    edges: [[0,1],[1,2],[2,3],[3,4],[3,5],[3,6]],
    parts: [
      part("Placement", "Panel · Service", "screen", "A service can target a specific server. The pipeline reads that placement to choose a remote builder and determine where the new runtime belongs.", ["engine/pipeline.ts","/packages/db/src/schema.ts"]),
      part("Capabilities", "Panel · Preflight", "check", "The panel checks whether the selected node supports the requested configuration. A host-only PM2 service, for example, cannot use the remote Docker builder.", ["lib/remoteDeploy.ts","lib/agentCapabilities.ts"]),
      part("Agent client", "Panel · Remote builder", "route", "The remote builder translates lifecycle steps into operations for the chosen server. The client sends each operation to the agent and returns its result to the pipeline.", ["engine/builders/remoteDocker.ts","lib/agentClient.ts"]),
      part("Node agent", "NINEDEPLOY_AGENT=1", "core", "The server starts in agent mode on the destination host. Its operation registry dispatches requests to handlers for tasks such as building images, probing containers and changing routes.", ["agent.ts","agentApp.ts","agentOps/index.ts"]),
      part("Images", "Node · Docker", "cube", "The node can build an image from source or pull an existing image. The runtime can then use that image on the destination machine.", ["agentOps/builds.ts","agentOps/images.ts"]),
      part("Containers", "Node · Lifecycle", "stack", "The agent starts and stops containers on this host. Local readiness checks tell the panel whether the candidate can receive traffic.", ["agentOps/containerLifecycle.ts","agentOps/containerReadiness.ts"]),
      part("Node proxy", "Node · Traefik", "route", "The route changes on the host that runs the workload. Public requests reach that host’s proxy and travel directly to the app without passing through the panel.", ["agentOps/proxyRouting.ts","engine/pipeline.ts"]),
    ],
  },
];
