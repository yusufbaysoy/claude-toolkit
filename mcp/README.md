# 🔌 MCP Servers

A curated set of [Model Context Protocol](https://modelcontextprotocol.io) servers for Claude Code, picked for **Laravel/PHP**, **mobile**, **game**, **desktop** and everyday development.

Every server below is also linked into this repo as a **git submodule** under [`servers/`](servers), pinned to a reviewed commit, so you can browse or build the source without leaving this repo:

```bash
git clone --recurse-submodules --shallow-submodules https://github.com/yusuf35350/claude-toolkit.git
# or, in an existing clone:
git submodule update --init --depth 1
```

You don't need the source to *use* a server: the install line under each one is all Claude Code needs. Ready-made configs are in [`examples/`](examples).

> **Windows (native, not WSL):** wrap `npx` servers with `cmd /c`, for example
> `claude mcp add playwright -- cmd /c npx @playwright/mcp@latest`.
> The PowerShell starter script does this for you.

**Jump to:** [Everyday](#-everyday) · [Laravel & PHP](#-laravel--php) · [Browser & testing](#-browser--testing) · [Game design](#-game-design) · [Mobile](#-mobile) · [Design](#-design) · [Local AI](#-local-ai) · [Build your own](#-build-your-own-mcp-server) · [More](#-find-more)

---

## 🧰 Everyday

#### [Context7](https://github.com/upstash/context7) · `servers/context7` · MIT
Up-to-date, version-specific docs for libraries (Laravel, React Native, Godot…) pulled straight into the prompt.
```bash
npx ctx7 setup
# or manually, with an API key from context7.com:
claude mcp add --transport http context7 https://mcp.context7.com/mcp --header "Authorization: Bearer YOUR_API_KEY"
```

#### Claude Code Docs (hosted)
Full-text search over the Claude Code documentation. No key, no install.
```bash
claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp
```

#### [Reference servers](https://github.com/modelcontextprotocol/servers) · `servers/reference-servers` · MIT / Apache-2.0
The official reference implementations from the MCP project.
```bash
claude mcp add sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
claude mcp add memory -- npx -y @modelcontextprotocol/server-memory
claude mcp add fetch -- uvx mcp-server-fetch
claude mcp add time -- uvx mcp-server-time
claude mcp add git -- uvx mcp-server-git --repository /path/to/repo
claude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem /path/to/allowed/dir
```

#### [Serena](https://github.com/oraios/serena) · `servers/serena` · MIT
Semantic code navigation and editing on top of language servers: find symbols, references and implementations instead of grepping.
```bash
uv tool install -p 3.13 serena-agent
claude mcp add --scope user serena -- serena start-mcp-server --context claude-code --project-from-cwd
```

#### [Desktop Commander](https://github.com/wonderwhy-er/DesktopCommanderMCP) · `servers/desktop-commander` · MIT
Terminal commands, long-running processes and file editing on your own machine.
```bash
claude mcp add --scope user desktop-commander -- npx -y @wonderwhy-er/desktop-commander@latest
```

#### [GitHub MCP Server](https://github.com/github/github-mcp-server) · `servers/github` · MIT
Issues, pull requests, Actions, code search and repository management through GitHub's official server.
```bash
claude mcp add-json github '{"type":"http","url":"https://api.githubcopilot.com/mcp","headers":{"Authorization":"Bearer YOUR_GITHUB_PAT"}}'
```

---

## 🐘 Laravel & PHP

#### [Laravel Boost](https://github.com/laravel/boost) · `servers/laravel-boost` · MIT
Laravel's official MCP server and AI guidelines: database schema and queries, application and browser logs, Tinker, and doc search matched to your package versions.
```bash
composer require laravel/boost --dev
php artisan boost:install      # detects Claude Code and writes the config
# manual alternative:
claude mcp add laravel-boost -- php artisan boost:mcp
```

#### [MySQL](https://github.com/benborla/mcp-server-mysql) · `servers/mysql` · MIT
Let Claude inspect schemas and run queries against a local MySQL / MariaDB (XAMPP works too).
```bash
claude mcp add mcp_server_mysql \
  -e MYSQL_HOST="127.0.0.1" -e MYSQL_PORT="3306" \
  -e MYSQL_USER="root" -e MYSQL_PASS="your_password" -e MYSQL_DB="your_database" \
  -- npx @benborla29/mcp-server-mysql
```

#### [Laravel MCP](https://github.com/laravel/mcp) · `servers/laravel-mcp` · MIT
Build your **own** MCP server inside a Laravel app: expose tools, resources and prompts from your routes.
```bash
composer require laravel/mcp
```

#### [MCP PHP SDK](https://github.com/modelcontextprotocol/php-sdk) · `servers/php-sdk` · MIT / Apache-2.0
The official PHP SDK for MCP, maintained with the Symfony team.
```bash
composer require mcp/sdk
```

#### [PHP MCP Server](https://github.com/php-mcp/server) · `servers/php-mcp-server` · MIT
Framework-agnostic PHP server library with attribute-based tool discovery.
```bash
composer require php-mcp/server
```

---

## 🌐 Browser & testing

#### [Playwright MCP](https://github.com/microsoft/playwright-mcp) · `servers/playwright` · Apache-2.0
Drive a real browser through accessibility snapshots: click, fill forms, test flows end to end.
```bash
claude mcp add playwright npx @playwright/mcp@latest
```

#### [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · `servers/chrome-devtools` · Apache-2.0
Performance insights, network requests, screenshots and console logs from a real Chrome, through DevTools.
```bash
claude mcp add chrome-devtools -- npx -y chrome-devtools-mcp@latest
# or as a Claude Code plugin:
# /plugin marketplace add ChromeDevTools/chrome-devtools-mcp
# /plugin install chrome-devtools-mcp@chrome-devtools-plugins
```

---

## 🎮 Game design

#### [MCP for Unity](https://github.com/CoplayDev/unity-mcp) · `servers/unity` · MIT
Control the Unity Editor from Claude: scenes, GameObjects, C# scripts, assets, tests and builds.
1. Unity → **Package Manager** → *Add package from git URL*:
   `https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main`
2. **Window → MCP for Unity → Configure All Detected Clients**

#### [Godot MCP](https://github.com/Coding-Solo/godot-mcp) · `servers/godot` · MIT
Launch the Godot editor, run projects in debug mode, read their output and manage scenes.
```bash
claude mcp add godot -e GODOT_PATH=/path/to/godot -- npx @coding-solo/godot-mcp
```

#### [Blender MCP](https://github.com/ahujasid/blender-mcp) · `servers/blender` · MIT
Model, texture and light 3D scenes in Blender: handy for game assets and 3D-printing prototypes.
```bash
uvx mcp-for-blender setup      # finds Claude Code, installs and enables the Blender add-on
```

---

## 📱 Mobile

#### [Mobile MCP](https://github.com/mobile-next/mobile-mcp) · `servers/mobile` · Apache-2.0
Control iOS and Android simulators, emulators and real devices: tap, type, screenshot, read the UI tree.
```bash
claude mcp add mobile-mcp -- npx -y @mobilenext/mobile-mcp@latest
```

---

## 🎨 Design

#### [Figma Context MCP](https://github.com/GLips/Figma-Context-MCP) · `servers/figma` · MIT
Give Claude the layout and styling of a Figma frame so it can implement it in code.
```bash
claude mcp add figma -- npx -y figma-developer-mcp --figma-api-key=YOUR-KEY --stdio
```

---

## 🦙 Local AI

#### [MCP Client for Ollama](https://github.com/jonigl/mcp-client-for-ollama) · `servers/ollama-client` · MIT
The other direction: use MCP servers from **local models** running in Ollama, from a terminal UI.
```bash
uv tool install --upgrade ollmcp
ollmcp
```

---

## 🛠️ Build your own MCP server

| Tool | Folder | Install | License |
|---|---|---|---|
| [FastMCP](https://github.com/PrefectHQ/fastmcp) (Python, high level) | `servers/fastmcp` | `uv add fastmcp` | Apache-2.0 |
| [Python SDK](https://github.com/modelcontextprotocol/python-sdk) (official) | `servers/python-sdk` | `uv add "mcp[cli]"` | MIT |
| [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) (official) | `servers/typescript-sdk` | `npm install @modelcontextprotocol/server` | MIT / Apache-2.0 |
| [Laravel MCP](https://github.com/laravel/mcp) | `servers/laravel-mcp` | `composer require laravel/mcp` | MIT |
| [MCP Inspector](https://github.com/modelcontextprotocol/inspector) (debug any server) | `servers/inspector` | `npx @modelcontextprotocol/inspector` | MIT / Apache-2.0 |

The [`mcp-builder`](../skills/mcp-ai/mcp-builder) and [`mcp-developer`](../skills/mcp-ai/mcp-developer) skills in this repo walk Claude through designing and testing a new server.

---

## 🔭 Find more

- [MCP Registry](https://registry.modelcontextprotocol.io): the official, searchable list of public servers
- [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers): the largest community list
- [Claude Code MCP docs](https://code.claude.com/docs/en/mcp): scopes, `.mcp.json`, auth and troubleshooting
- [MCP docs](https://modelcontextprotocol.io): protocol, concepts and server guides
