// Site-wide links and install commands. Anything still in [SQUARE_BRACKETS] is an unfilled placeholder.
export const site = {
  github: "https://github.com/getCulvert/Culvert",
  dashboardUrl: "https://app.getculvert.com",
  statusUrl: "https://status.getculvert.com",
  xUrl: "https://x.com/getculvert",
  discordUrl: "[DISCORD_URL]",
};

export const install = [
  { id: "macos", label: "macOS (Homebrew)", cmd: "brew install getculvert/tap/culvert" },
  { id: "windows", label: "Windows", cmd: "npx @getculvert/culvert http 3000" },
  { id: "linux", label: "Linux", cmd: "curl -fsSL https://getculvert.com/install.sh | sh" },
  { id: "npm", label: "npm", cmd: "npx @getculvert/culvert http 3000" },
  { id: "docker", label: "Docker", cmd: "docker run --rm -it --network host ghcr.io/getculvert/culvert http 3000" },
];

export const guides = [
  { href: "/guides/webhooks", title: "Test Stripe webhooks locally" },
  { href: "/guides/share-localhost", title: "Share localhost with a public URL" },
  { href: "/guides/homelab", title: "Access your home server behind CGNAT" },
  { href: "/guides/mcp", title: "Expose a local MCP server to AI agents" },
];
