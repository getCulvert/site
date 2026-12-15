<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/culvert-typing-on-dark.svg">
    <img src="public/brand/culvert-typing.svg" alt="Culvert" width="360">
  </picture>
</p>

<h3 align="center">Share localhost with the world.</h3>

<p align="center">
  Public HTTPS URLs for your local apps. Permanent subdomain, no warning page, open-source client.
</p>

<p align="center">
  <a href="https://getculvert.com">Website</a> ·
  <a href="https://getculvert.com/docs">Docs</a> ·
  <a href="https://getculvert.com/pricing">Pricing</a> ·
  <a href="https://getculvert.com/changelog">Changelog</a> ·
  <a href="https://status.getculvert.com">Status</a>
</p>

<p align="center">
  <img alt="Status: public beta" src="https://img.shields.io/badge/status-public%20beta-F97316?style=flat-square&labelColor=18181B">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-FAFAF9?style=flat-square&labelColor=18181B">
  <img alt="Platforms: macOS, Windows, Linux" src="https://img.shields.io/badge/platforms-macOS%20%7C%20Windows%20%7C%20Linux-FAFAF9?style=flat-square&labelColor=18181B">
</p>

---

Culvert is a tunnel service. Run one command on your machine and get a permanent HTTPS address on the internet that forwards to `localhost`.

```console
$ culvert http 3000
✓ Tunnel online
  https://cal.culvert.app  →  http://localhost:3000
  Inspector: http://localhost:4040
```

The Culvert client is open source under the MIT licence at [getCulvert/Culvert](https://github.com/getCulvert/Culvert), so you can read exactly what runs on your machine.

> **Public beta.** Commands and flags may still change before 1.0.

## Why Culvert

- **Permanent subdomain.** Your URL stays the same between restarts, on the free plan too.
- **No warning page.** Visitors see your app, not an interstitial.
- **Automatic HTTPS.** Every tunnel gets a valid certificate on `*.culvert.app`.
- **Request inspector.** See every request at `localhost:4040` and replay it with one click.
- **Open-source client.** MIT-licensed, on GitHub.

## Install

**macOS (Homebrew)**

```bash
brew install getculvert/tap/culvert
```

**Linux**

```bash
curl -fsSL https://getculvert.com/install.sh | sh
```

**Windows and anywhere with Node.js (npm)**

```bash
npx @getculvert/culvert http 3000
```

Culvert isn't on winget yet.

**Docker**

```bash
docker run --rm -it --network host ghcr.io/getculvert/culvert http 3000
```

## Quickstart

```bash
# 1. Sign in (opens your browser)
culvert login

# 2. Expose the app running on port 3000
culvert http 3000

# 3. Open the https://….culvert.app URL from anywhere
```

Full walkthrough: [getculvert.com/docs/quickstart](https://getculvert.com/docs/quickstart)

## Usage

| Command | What it does |
|---|---|
| `culvert login` | Sign in through your browser and save a token on this machine |
| `culvert logout` | Remove the saved token |
| `culvert http <port>` | Expose a local web server over HTTPS |
| `culvert http <port> --subdomain <name>` | Serve on `<name>.culvert.app` |
| `culvert http <port> --host-header <value>` | Rewrite the Host header sent to your app |
| `culvert start [name...]` | Start tunnels from the config file (all of them if no names) |
| `culvert status` | Show your plan, usage and active tunnels |
| `culvert --help` | Show help for any command |

See the [CLI reference](https://getculvert.com/docs/cli) for every command and flag.

### Config file

Define several tunnels in `~/.culvert/config.yml`:

```yaml
version: 1
tunnels:
  web:
    proto: http
    target: 3000
    subdomain: cal
  api:
    proto: http
    target: 127.0.0.1:8080
    host_header: rewrite
```

```bash
culvert start
```

### CI and Docker

Pass your token with the `CULVERT_TOKEN` environment variable:

```yaml
# GitHub Actions
- name: Start tunnel
  run: npx @getculvert/culvert http 3000 &
  env:
    CULVERT_TOKEN: ${{ secrets.CULVERT_TOKEN }}
```

## What people use it for

- **Testing webhooks** from Stripe, GitHub, Shopify, Discord and Twilio against code on your laptop ([guide](https://getculvert.com/guides/webhooks))
- **Sharing work in progress** with a client or teammate as a live link ([guide](https://getculvert.com/guides/share-localhost))
- **Reaching a homelab** behind CGNAT without port forwarding ([guide](https://getculvert.com/guides/homelab))
- **Connecting AI agents** to a local MCP server or API ([guide](https://getculvert.com/guides/mcp))

## Plans

| | Free | Pro (coming soon) |
|---|---|---|
| Price | $0 | $8 USD/month |
| Active tunnels | 4 | 50 |
| Bandwidth | 10 GB/month | 100 GB/month |
| Reserved subdomains | 2 | 15 |
| Custom domains | — | 5 |
| Request inspector | ✓ | ✓ |

We'll give at least 30 days' notice before reducing free-plan limits. Details: [getculvert.com/pricing](https://getculvert.com/pricing).

## Coming next

Planned, not available yet: TCP tunnels · UDP tunnels · Custom domains · Teams · Private networking.

## How it works

The client opens an outbound connection from your machine to Culvert's edge (in Sydney). Visitors reach `https://<name>.culvert.app`, and the edge forwards each request through that connection to your local port. You don't open any ports or change your router.

If your network blocks UDP, the client falls back to TLS over port 443.

## Security and privacy

- We keep account details and tunnel metadata, with request logs kept for 7 days for abuse handling. We don't sell your data. Read the [privacy policy](https://getculvert.com/privacy).
- Found a Culvert URL being abused? [Report it](https://getculvert.com/abuse) or email abuse@getculvert.com.
- Use of the service is covered by the [terms](https://getculvert.com/terms) and [acceptable use policy](https://getculvert.com/acceptable-use).

## Contributing

Issues and pull requests are welcome on [getCulvert/Culvert](https://github.com/getCulvert/Culvert). Open an [issue](https://github.com/getCulvert/Culvert/issues) to report a bug or suggest a feature.

## Licence

The Culvert client is released under the [MIT licence](https://github.com/getCulvert/Culvert/blob/main/LICENSE).

---

<p align="center">
  <img src="public/brand/culvert-mark.svg" alt="" width="28"><br>
  <sub>Built by the Culvert team in Australia.</sub><br>
  <sub>Working on the website itself? See <a href="DEVELOPMENT.md">DEVELOPMENT.md</a>.</sub>
</p>
