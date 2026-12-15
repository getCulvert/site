// Docs navigation and search index. Order here is sidebar order.
export type DocPage = { slug: string; title: string; description: string; keywords: string; group: string };

export const docs: DocPage[] = [
  { group: "Getting started", slug: "quickstart", title: "Quickstart", description: "Install, log in, and start your first tunnel.", keywords: "start first tunnel login install http 3000" },
  { group: "Getting started", slug: "installation", title: "Installation", description: "Install the client on macOS, Windows, Linux, npm or Docker.", keywords: "brew winget curl npx docker install" },
  { group: "Getting started", slug: "authentication", title: "Authentication", description: "Log in from the CLI, manage tokens, and log out.", keywords: "login logout token auth browser keychain credentials" },
  { group: "Tunnels", slug: "http-tunnels", title: "HTTP tunnels", description: "Expose a local web server with a permanent HTTPS URL.", keywords: "http subdomain host-header https port web" },
  { group: "Tunnels", slug: "tcp-tunnels", title: "TCP tunnels", description: "Coming soon: expose databases, SSH and game servers over TCP.", keywords: "tcp ssh postgres database game server port" },
  { group: "Tunnels", slug: "inspector", title: "Request inspector", description: "See and replay every request at localhost:4040.", keywords: "inspector replay requests 4040 debug webhook" },
  { group: "Configuration", slug: "config", title: "Config file", description: "Define several tunnels in one YAML file.", keywords: "yaml config file multiple tunnels start target validate" },
  { group: "Configuration", slug: "ci-docker", title: "CI and Docker", description: "Run the client in CI pipelines and containers.", keywords: "ci github actions docker container token env" },
  { group: "Reference", slug: "limits", title: "Limits and fair use", description: "Plan limits and what counts as fair use.", keywords: "limits bandwidth tunnels fair use quota" },
  { group: "Reference", slug: "troubleshooting", title: "Troubleshooting", description: "UDP blocked, corporate proxies and reconnects.", keywords: "udp blocked proxy reconnect error firewall 443" },
  { group: "Reference", slug: "cli", title: "CLI reference", description: "Every command and flag.", keywords: "cli commands flags reference help version" },
];

export const docGroups = Array.from(new Set(docs.map((d) => d.group)));

// Where "Edit this page on GitHub" points. Confirm the repo and path before launch.
export const docsEditBase = "https://github.com/getCulvert/Culvert/edit/main/docs";
