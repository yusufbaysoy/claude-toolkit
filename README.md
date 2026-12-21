<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,55:1e3a8a,100:f97316&height=190&section=header&text=claude-toolkit&fontSize=56&fontColor=ffffff&fontAlignY=36&desc=Skills%20%C2%B7%20MCP%20servers%20%C2%B7%20configs%20for%20Claude%20Code&descSize=18&descAlignY=58&animation=fadeIn" width="100%" alt="claude-toolkit: skills, MCP servers and configs for Claude Code"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Skills-91-F97316?style=for-the-badge&logo=claude&logoColor=white" alt="91 skills"/>
  <img src="https://img.shields.io/badge/MCP%20servers-22-1e3a8a?style=for-the-badge&logo=modelcontextprotocol&logoColor=white" alt="22 MCP servers"/>
  <img src="https://img.shields.io/badge/Sources-13%20open--source%20repos-22C55E?style=for-the-badge" alt="13 open-source repositories"/>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Scripts-MIT-0f172a?style=for-the-badge" alt="MIT license for scripts"/></a>
</p>

<p align="center">
  <b>🇬🇧 English</b> &nbsp;·&nbsp; <a href="#-türkçe">🇹🇷 Türkçe</a>
</p>

---

My hand-picked set of **Claude Code skills** and **MCP servers**, grouped by what I actually build: **Laravel & PHP**, **mobile apps**, **game design**, **desktop (PC) apps**, **MCP & AI tooling**, plus the everyday workflow skills that make Claude plan, debug and review better.

Everything here is open source and credited. Skills are copied unmodified from their authors (with their licenses), MCP servers are linked as pinned git submodules, and a weekly workflow pulls upstream updates as a pull request so nothing goes stale silently.

## 📦 What's inside

| Folder | What | Count |
|---|---|---|
| [`skills/`](skills) | Skill folders (`SKILL.md` + references/scripts), one subfolder per category | 91 |
| [`mcp/`](mcp) | MCP server catalog with one-line installs, and the servers as submodules | 22 |
| [`mcp/examples/`](mcp/examples) | Ready `.mcp.json` files: starter, Laravel, mobile, game dev | 4 |
| [`scripts/`](scripts) | Installers for macOS/Linux and Windows, and the sync script | 5 |
| [`.claude-plugin/`](.claude-plugin) | Plugin marketplace: install a whole category with one command | 8 plugins |

## 🚀 Quick start

### Option 1: Claude Code plugin marketplace (recommended)

Inside Claude Code:

```text
/plugin marketplace add yusuf35350/claude-toolkit
/plugin install laravel-php@claude-toolkit
/plugin install dev-workflow@claude-toolkit
```

Available plugins: `laravel-php`, `mobile`, `game-dev`, `desktop`, `mcp-ai`, `dev-workflow`, `frontend-design`, `documents`.

### Option 2: Install script

```bash
git clone https://github.com/yusuf35350/claude-toolkit.git && cd claude-toolkit

./scripts/install-skills.sh --list                 # see categories
./scripts/install-skills.sh laravel-php mobile     # into ~/.claude/skills
./scripts/install-skills.sh --project game-dev     # into ./.claude/skills of the current project
```

Windows (PowerShell):

```powershell
.\scripts\install-skills.ps1 laravel-php mobile
```

### Option 3: Copy by hand

Copy any folder from `skills/<category>/` into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

### MCP servers

```bash
./scripts/add-mcp-starter.sh        # docs, sequential thinking, memory, fetch, Playwright, Chrome DevTools
# Windows: .\scripts\add-mcp-starter.ps1
```

Then pick extras from the **[MCP catalog](mcp/README.md)** (Laravel Boost, MySQL, Unity, Godot, Blender, Mobile, Figma, GitHub…) or drop one of the **[example `.mcp.json` files](mcp/examples)** into a project.

---

## 🧠 Skills

<!-- SKILLS_START -->
**91 skills** from **13 open-source repositories.**



<details>
<summary><b>laravel-php</b> · 25 skills · Laravel, Eloquent, PHP type safety, static analysis and tooling</summary>

| Skill | What it does | Author |
|---|---|---|
| [`laravel-specialist`](skills/laravel-php/laravel-specialist/SKILL.md) | Build and configure Laravel 12+ applications, including creating Eloquent models and relationships, implementing Sanctum authentication, configuring Horizon queues,… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`php-pro`](skills/laravel-php/php-pro/SKILL.md) | Use when building PHP applications with modern PHP 8.3+ features, Laravel, or Symfony frameworks. Invokes strict typing, PHPStan level 9, async patterns with Swoole,… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`sql-pro`](skills/laravel-php/sql-pro/SKILL.md) | Optimizes SQL queries, designs database schemas, and troubleshoots performance issues. Use when a user asks why their query is slow, needs help writing complex joins or… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`eloquent-best-practices`](skills/laravel-php/eloquent-best-practices/SKILL.md) | Best practices for Laravel Eloquent ORM including query optimization, relationship management, and avoiding common pitfalls like N+1 queries. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-api-resource-patterns`](skills/laravel-php/laravel-api-resource-patterns/SKILL.md) | Best practices for Laravel API Resources including resource transformation, collection handling, conditional attributes, and relationship loading. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-validation-patterns`](skills/laravel-php/laravel-validation-patterns/SKILL.md) | Best practices for Laravel validation including Form Requests, custom rules, conditional validation, and input sanitization. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-authorization-patterns`](skills/laravel-php/laravel-authorization-patterns/SKILL.md) | Best practices for Laravel authorization including Gates, Policies, middleware auth, and Blade directives for access control. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-middleware-patterns`](skills/laravel-php/laravel-middleware-patterns/SKILL.md) | Best practices for Laravel middleware including before/after patterns, terminable middleware, groups, parameters, and common middleware implementations. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-blade-component-patterns`](skills/laravel-php/laravel-blade-component-patterns/SKILL.md) | Best practices for Laravel Blade components including class-based and anonymous components, slots, attribute bags, and reusable UI patterns. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-queue-patterns`](skills/laravel-php/laravel-queue-patterns/SKILL.md) | Best practices for Laravel queues including job structure, batching, chaining, middleware, retry strategies, and error handling. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-caching-strategies`](skills/laravel-php/laravel-caching-strategies/SKILL.md) | Best practices for Laravel caching including cache patterns, tags, atomic locks, flexible cache, and cache invalidation strategies. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-task-scheduling`](skills/laravel-php/laravel-task-scheduling/SKILL.md) | Best practices for Laravel task scheduling including defining schedules, frequency constraints, overlap prevention, and monitoring hooks. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-notification-patterns`](skills/laravel-php/laravel-notification-patterns/SKILL.md) | Best practices for Laravel notifications including multi-channel delivery, mail and database notifications, queueing, and on-demand recipients. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-event-driven-architecture`](skills/laravel-php/laravel-event-driven-architecture/SKILL.md) | Best practices for Laravel events and listeners including event discovery, queued listeners, subscribers, and model events for decoupled architecture. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-feature-flags`](skills/laravel-php/laravel-feature-flags/SKILL.md) | Best practices for Laravel Pennant feature flags including defining features, checking activation, scoping, rich values for A/B testing, and gradual rollouts. | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-tdd`](skills/laravel-php/laravel-tdd/SKILL.md) | Test-Driven Development specifically for Laravel applications using Pest PHP. Use when implementing any Laravel feature or bugfix - write the test first, watch it fail,… | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-systematic-debugging`](skills/laravel-php/laravel-systematic-debugging/SKILL.md) | Systematic debugging process for Laravel applications - ensures root cause investigation before attempting fixes. Use for any Laravel issue (test failures, bugs,… | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`laravel-brainstorming`](skills/laravel-php/laravel-brainstorming/SKILL.md) | Use when creating or developing Laravel features, before writing code or implementation plans - refines rough ideas into fully-formed Laravel designs through… | [iserter/laravel-claude-agents](https://github.com/iserter/laravel-claude-agents) |
| [`spatie-laravel-php`](skills/laravel-php/spatie-laravel-php/SKILL.md) | Apply Spatie's Laravel and PHP coding standards for any task that creates, edits, reviews, refactors, or formats Laravel/PHP code or Blade templates; use for… | [spatie/guidelines-skills](https://github.com/spatie/guidelines-skills) |
| [`spatie-security`](skills/laravel-php/spatie-security/SKILL.md) | Apply Spatie's security guidelines when configuring applications, databases, servers, credentials, or signed Git commits, or when reviewing code for security concerns;… | [spatie/guidelines-skills](https://github.com/spatie/guidelines-skills) |
| [`laravel-advanced-concepts`](skills/laravel-php/laravel-advanced-concepts/SKILL.md) | Advanced Laravel architectural patterns: Feature Flags, State Machines, and Event Sourcing. Use this skill whenever a user asks about: toggling features for… | [peterfox/agent-skills](https://github.com/peterfox/agent-skills) |
| [`phpstan-developer`](skills/laravel-php/phpstan-developer/SKILL.md) | Build PHPStan rules, collectors, and extensions that analyze PHP code for custom errors. Use when asked to create, modify, or explain PHPStan rules, collectors, or type… | [peterfox/agent-skills](https://github.com/peterfox/agent-skills) |
| [`php-type-safety`](skills/laravel-php/php-type-safety/SKILL.md) | PHP type safety patterns using webmozarts/assert for runtime validation combined with PHPDoc annotations for static analysis. Use this skill whenever writing or… | [peterfox/agent-skills](https://github.com/peterfox/agent-skills) |
| [`rector-developer`](skills/laravel-php/rector-developer/SKILL.md) | Build Rector PHP rules that transform PHP code via AST. Use when asked to create, modify, or explain Rector rules for PHP code transformations. Rector rules use the… | [peterfox/agent-skills](https://github.com/peterfox/agent-skills) |
| [`composer-upgrade`](skills/laravel-php/composer-upgrade/SKILL.md) | Guides PHP project upgrades using Composer commands. Use when helping users upgrade PHP packages, check for security vulnerabilities with `composer audit`, prioritize… | [peterfox/agent-skills](https://github.com/peterfox/agent-skills) |

</details>

<details>
<summary><b>mobile</b> · 7 skills · React Native, Flutter and mobile app workflows</summary>

| Skill | What it does | Author |
|---|---|---|
| [`react-native-expert`](skills/mobile/react-native-expert/SKILL.md) | Builds, optimizes, and debugs cross-platform mobile applications with React Native and Expo. Implements navigation hierarchies (tabs, stacks, drawers), configures… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`flutter-expert`](skills/mobile/flutter-expert/SKILL.md) | Use when building cross-platform applications with Flutter 3+ and Dart. Invoke for widget development, Riverpod/Bloc state management, GoRouter navigation,… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`react-native-best-practices`](skills/mobile/react-native-best-practices/SKILL.md) | Provides React Native performance optimization guidelines for FPS, TTI, bundle size, memory leaks, re-renders, and animations. Applies to tasks involving Hermes… | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| [`upgrading-react-native`](skills/mobile/upgrading-react-native/SKILL.md) | Upgrades React Native apps to newer versions by applying rn-diff-purge template diffs, updating package.json dependencies, migrating native iOS and Android… | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| [`react-navigation`](skills/mobile/react-navigation/SKILL.md) | Provides React Navigation UI patterns for stacks, tabs, drawers etc. Use when building navigation UIs with React Navigation, configuring headers, bottom sheets or… | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| [`github-actions`](skills/mobile/github-actions/SKILL.md) | GitHub Actions workflow patterns for React Native iOS simulator and Android emulator cloud builds with downloadable artifacts. Use when setting up CI build pipelines or… | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| [`vercel-react-native-skills`](skills/mobile/react-native-skills/SKILL.md) | React Native and Expo best practices for building performant mobile apps. Use when building React Native components, optimizing list performance, implementing… | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |

</details>

<details>
<summary><b>game-dev</b> · 3 skills · Game design and engine work (Unity, Godot, Unreal)</summary>

| Skill | What it does | Author |
|---|---|---|
| [`game-developer`](skills/game-dev/game-developer/SKILL.md) | Use when building game systems, implementing Unity/Unreal Engine features, or optimizing game performance. Invoke to implement ECS architecture, configure physics… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`game-development`](skills/game-dev/game-development/SKILL.md) | Game development with Unity, Unreal Engine, and Godot. Use when building games, implementing game mechanics, physics, AI, or working with game engines. | [travisjneuman/.claude](https://github.com/travisjneuman/.claude) |
| [`godot`](skills/game-dev/godot/SKILL.md) | Develop, test, build, and deploy Godot 4.x games. Includes GdUnit4 for GDScript unit tests and PlayGodot for game automation and E2E testing. Supports web/desktop… | [Randroids-Dojo/Godot-Claude-Skills](https://github.com/Randroids-Dojo/Godot-Claude-Skills) |

</details>

<details>
<summary><b>desktop</b> · 5 skills · Desktop / PC apps: Electron, Tauri, C#, Python, CLI tools</summary>

| Skill | What it does | Author |
|---|---|---|
| [`csharp-developer`](skills/desktop/csharp-developer/SKILL.md) | Use when building C# applications with .NET 10+, ASP.NET Core APIs, or Blazor web apps. Builds REST APIs using minimal or controller-based routing, configures database… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`python-pro`](skills/desktop/python-pro/SKILL.md) | Use when building Python 3.11+ applications requiring type safety, async programming, or robust error handling. Generates type-annotated Python code, configures mypy in… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`cli-developer`](skills/desktop/cli-developer/SKILL.md) | Use when building CLI tools, implementing argument parsing, or adding interactive prompts. Invoke for parsing flags and subcommands, displaying progress bars and… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`electron-desktop`](skills/desktop/electron-desktop/SKILL.md) | Desktop application development with Electron for Windows, macOS, and Linux. Use when building cross-platform desktop apps, implementing native OS features, or… | [travisjneuman/.claude](https://github.com/travisjneuman/.claude) |
| [`tauri-desktop`](skills/desktop/tauri-desktop/SKILL.md) | Tauri 2.0 project setup, Rust backend + web frontend, plugin system, IPC commands, security model, auto-update, and mobile support. Use when building lightweight… | [travisjneuman/.claude](https://github.com/travisjneuman/.claude) |

</details>

<details>
<summary><b>mcp-ai</b> · 8 skills · Building MCP servers, skills, prompts and LLM apps</summary>

| Skill | What it does | Author |
|---|---|---|
| [`mcp-builder`](skills/mcp-ai/mcp-builder/SKILL.md) | Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools. Use when building… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`skill-creator`](skills/mcp-ai/skill-creator/SKILL.md) | Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, edit, or optimize an existing… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`claude-api`](skills/mcp-ai/claude-api/SKILL.md) | Reference for the Claude API / Anthropic SDK — model ids, pricing, params, streaming, tool use, MCP, agents, caching, token counting, model migration. TRIGGER — read… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`writing-skills`](skills/mcp-ai/writing-skills/SKILL.md) | Use when creating new skills, editing existing skills, or verifying skills work before deployment | [obra/superpowers](https://github.com/obra/superpowers) |
| [`context-engineering`](skills/mcp-ai/context-engineering/SKILL.md) | Optimizes agent context setup. Use when starting a new session, when agent output quality degrades, when switching between tasks, or when you need to configure rules… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`mcp-developer`](skills/mcp-ai/mcp-developer/SKILL.md) | Use when building, debugging, or extending MCP servers or clients that connect AI systems with external tools and data sources. Invoke to implement tool handlers,… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`prompt-engineer`](skills/mcp-ai/prompt-engineer/SKILL.md) | Writes, refactors, and evaluates prompts for LLMs — generating optimized prompt templates, structured output schemas, evaluation rubrics, and test suites. Use when… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |
| [`rag-architect`](skills/mcp-ai/rag-architect/SKILL.md) | Designs and implements production-grade RAG systems by chunking documents, generating embeddings, configuring vector stores, building hybrid search pipelines, applying… | [jeffallan/claude-skills](https://github.com/jeffallan/claude-skills) |

</details>

<details>
<summary><b>dev-workflow</b> · 26 skills · Planning, debugging, TDD, code review and shipping</summary>

| Skill | What it does | Author |
|---|---|---|
| [`using-superpowers`](skills/dev-workflow/using-superpowers/SKILL.md) | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions | [obra/superpowers](https://github.com/obra/superpowers) |
| [`brainstorming`](skills/dev-workflow/brainstorming/SKILL.md) | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or… | [obra/superpowers](https://github.com/obra/superpowers) |
| [`writing-plans`](skills/dev-workflow/writing-plans/SKILL.md) | Use when you have a spec or requirements for a multi-step task, before touching code | [obra/superpowers](https://github.com/obra/superpowers) |
| [`executing-plans`](skills/dev-workflow/executing-plans/SKILL.md) | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available | [obra/superpowers](https://github.com/obra/superpowers) |
| [`systematic-debugging`](skills/dev-workflow/systematic-debugging/SKILL.md) | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes | [obra/superpowers](https://github.com/obra/superpowers) |
| [`test-driven-development`](skills/dev-workflow/test-driven-development/SKILL.md) | Use when implementing any feature or bugfix, before writing implementation code | [obra/superpowers](https://github.com/obra/superpowers) |
| [`verification-before-completion`](skills/dev-workflow/verification-before-completion/SKILL.md) | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before… | [obra/superpowers](https://github.com/obra/superpowers) |
| [`requesting-code-review`](skills/dev-workflow/requesting-code-review/SKILL.md) | Use when completing tasks, implementing major features, or before merging to verify work meets requirements | [obra/superpowers](https://github.com/obra/superpowers) |
| [`receiving-code-review`](skills/dev-workflow/receiving-code-review/SKILL.md) | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor… | [obra/superpowers](https://github.com/obra/superpowers) |
| [`using-git-worktrees`](skills/dev-workflow/using-git-worktrees/SKILL.md) | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native… | [obra/superpowers](https://github.com/obra/superpowers) |
| [`subagent-driven-development`](skills/dev-workflow/subagent-driven-development/SKILL.md) | Use when executing implementation plans with independent tasks in the current session | [obra/superpowers](https://github.com/obra/superpowers) |
| [`dispatching-parallel-agents`](skills/dev-workflow/dispatching-parallel-agents/SKILL.md) | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies | [obra/superpowers](https://github.com/obra/superpowers) |
| [`finishing-a-development-branch`](skills/dev-workflow/finishing-a-development-branch/SKILL.md) | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work | [obra/superpowers](https://github.com/obra/superpowers) |
| [`grill-me`](skills/dev-workflow/grill-me/SKILL.md) | A relentless interview to sharpen a plan or design. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`handoff`](skills/dev-workflow/handoff/SKILL.md) | Compact the current conversation into a handoff document for another agent to pick up. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`improve-codebase-architecture`](skills/dev-workflow/improve-codebase-architecture/SKILL.md) | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`git-guardrails-claude-code`](skills/dev-workflow/git-guardrails-claude-code/SKILL.md) | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive… | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`karpathy-guidelines`](skills/dev-workflow/karpathy-guidelines/SKILL.md) | Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface… | [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills) |
| [`security-and-hardening`](skills/dev-workflow/security-and-hardening/SKILL.md) | Hardens code against vulnerabilities. Use when auditing an input handler for vulnerabilities, when handling user input, authentication, data storage, or external… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`performance-optimization`](skills/dev-workflow/performance-optimization/SKILL.md) | Optimizes application performance across frontend, backend, queries, and databases. Use when performance requirements exist, when you suspect performance regressions,… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`api-and-interface-design`](skills/dev-workflow/api-and-interface-design/SKILL.md) | Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or GraphQL endpoints, defining type… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`shipping-and-launch`](skills/dev-workflow/shipping-and-launch/SKILL.md) | Prepares production launches. Use when preparing to deploy to production, or when asking what needs to be in place before shipping. Use when you need a pre-launch… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`documentation-and-adrs`](skills/dev-workflow/documentation-and-adrs/SKILL.md) | Records decisions and documentation, and detects when documentation has drifted from the code it describes. Use when you need to document an architecture decision (ADR)… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`ci-cd-and-automation`](skills/dev-workflow/ci-cd-and-automation/SKILL.md) | Automates CI/CD pipeline setup. Use when setting up or modifying build and deployment pipelines. Use when you need to automate quality gates, configure test runners in… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`code-simplification`](skills/dev-workflow/code-simplification/SKILL.md) | Simplifies code for clarity. Use when refactoring code for clarity without changing behavior. Use when code works but is harder to read, maintain, or extend than it… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`spatie-version-control`](skills/dev-workflow/spatie-version-control/SKILL.md) | Apply Spatie's version control conventions when creating commits, branches, pull requests, or managing Git repositories; use for naming repos, writing commit messages,… | [spatie/guidelines-skills](https://github.com/spatie/guidelines-skills) |

</details>

<details>
<summary><b>frontend-design</b> · 13 skills · UI engineering, design systems, accessibility, web testing, SEO</summary>

| Skill | What it does | Author |
|---|---|---|
| [`frontend-design`](skills/frontend-design/frontend-design/SKILL.md) | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`webapp-testing`](skills/frontend-design/webapp-testing/SKILL.md) | Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`web-artifacts-builder`](skills/frontend-design/web-artifacts-builder/SKILL.md) | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui). Use for complex… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`theme-factory`](skills/frontend-design/theme-factory/SKILL.md) | Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`canvas-design`](skills/frontend-design/canvas-design/SKILL.md) | Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design,… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`algorithmic-art`](skills/frontend-design/algorithmic-art/SKILL.md) | Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code, generative art,… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`frontend-ui-engineering`](skills/frontend-design/frontend-ui-engineering/SKILL.md) | Builds production-quality, accessible, responsive user-facing UIs. Use when building or modifying interfaces and pages, creating components, implementing layouts,… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`accessibility-engineering`](skills/frontend-design/accessibility-engineering/SKILL.md) | Audits existing interfaces for WCAG 2.2 AA conformance and remediates the violations found. Use when auditing a page or component for accessibility, running axe-core or… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`browser-testing-with-devtools`](skills/frontend-design/browser-testing-with-devtools/SKILL.md) | Tests in real browsers via Chrome DevTools MCP. Use when building or debugging anything that runs in a browser. Use when you need to inspect the DOM, capture console… | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| [`vercel-react-best-practices`](skills/frontend-design/react-best-practices/SKILL.md) | React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to… | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| [`vercel-composition-patterns`](skills/frontend-design/composition-patterns/SKILL.md) | React composition patterns that scale. Use when refactoring components with boolean prop proliferation, building flexible component libraries, or designing reusable… | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| [`web-design-guidelines`](skills/frontend-design/web-design-guidelines/SKILL.md) | Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against… | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| [`seo-analytics-auditor`](skills/frontend-design/seo-analytics-auditor/SKILL.md) | Use this skill when auditing SEO, analyzing Core Web Vitals, verifying meta tags, checking structured data, or troubleshooting analytics implementations. Covers Google… | [travisjneuman/.claude](https://github.com/travisjneuman/.claude) |

</details>

<details>
<summary><b>documents</b> · 4 skills · Word, PDF, PowerPoint and Excel files</summary>

| Skill | What it does | Author |
|---|---|---|
| [`docx`](skills/documents/docx/SKILL.md) | Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx files) or Word templates (.dotx files). Triggers include: any mention… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`pdf`](skills/documents/pdf/SKILL.md) | Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`pptx`](skills/documents/pptx/SKILL.md) | Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch decks, or presentations;… | [anthropics/skills](https://github.com/anthropics/skills) |
| [`xlsx`](skills/documents/xlsx/SKILL.md) | Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx,… | [anthropics/skills](https://github.com/anthropics/skills) |

</details>
<!-- SKILLS_END -->

---

## 🔌 MCP servers at a glance

| Area | Servers |
|---|---|
| 🧰 Everyday | Context7 · Claude Code Docs · Sequential Thinking · Memory · Fetch · Git · Filesystem · Time · Serena · Desktop Commander · GitHub |
| 🐘 Laravel & PHP | Laravel Boost · MySQL · Laravel MCP · MCP PHP SDK · PHP MCP Server |
| 🌐 Browser & testing | Playwright · Chrome DevTools |
| 🎮 Game design | MCP for Unity · Godot MCP · Blender MCP |
| 📱 Mobile | Mobile MCP |
| 🎨 Design | Figma Context MCP |
| 🦙 Local AI | MCP Client for Ollama |
| 🛠️ Build your own | FastMCP · Python SDK · TypeScript SDK · MCP Inspector |

Full list with install commands: **[mcp/README.md](mcp/README.md)**.

---

## 🔄 Staying up to date

- **Skills:** [`sync-skills.yml`](.github/workflows/sync-skills.yml) runs every Monday, re-downloads every skill listed in [`sources.json`](sources.json) and opens a pull request with the changes, so upstream edits get reviewed before they land. Run it locally with `node scripts/sync-skills.mjs`.
- **MCP servers:** [Dependabot](.github/dependabot.yml) opens a pull request when a submodule has new commits.
- **Adding a skill:** add its repo and path to `sources.json`, run the sync script, commit. The README catalog, `marketplace.json`, `THIRD_PARTY_NOTICES.md` and `sources.lock.json` are regenerated for you.

Only repositories whose license allows redistribution are vendored. Good collections without a license, such as [laravel/agent-skills](https://github.com/laravel/agent-skills), are linked below instead of copied.

## 🔗 More places to find skills and servers

- [anthropics/skills](https://github.com/anthropics/skills): Anthropic's official skills
- [Laravel Skills directory](https://skills.laravel.cloud) and [laravel/agent-skills](https://github.com/laravel/agent-skills): official Laravel skills
- [skills.sh](https://skills.sh): searchable skills registry, `npx skills add owner/repo`
- [MCP Registry](https://registry.modelcontextprotocol.io) and [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)
- [Claude Code docs: MCP](https://code.claude.com/docs/en/mcp)

## 🙏 Credits & licenses

All skills belong to their authors: see **[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)** and the `LICENSE` / `UPSTREAM.md` file inside each skill folder. The scripts, configs and docs written for this repo are MIT licensed ([LICENSE](LICENSE)). If you're an author and want your work removed or credited differently, open an issue.

---

## 🇹🇷 Türkçe

Claude Code için seçtiğim **skill**'ler ve **MCP sunucuları**: Laravel & PHP, mobil uygulama, oyun tasarımı, PC (masaüstü) uygulamaları, MCP & yapay zeka araçları ve günlük geliştirme akışı (planlama, hata ayıklama, TDD, code review).

**Kurulum (en kolayı):** Claude Code içinde

```text
/plugin marketplace add yusuf35350/claude-toolkit
/plugin install laravel-php@claude-toolkit
```

**Script ile:** repoyu klonla, sonra `./scripts/install-skills.sh laravel-php mobile` (Windows'ta `.\scripts\install-skills.ps1 laravel-php mobile`). Kategori listesini görmek için `--list`.

**MCP sunucuları:** `./scripts/add-mcp-starter.sh` (Windows: `.\scripts\add-mcp-starter.ps1`) temel seti kurar. Laravel Boost, MySQL, Unity, Godot, Blender, mobil ve Figma için [mcp/README.md](mcp/README.md) dosyasına bak; hazır `.mcp.json` örnekleri [mcp/examples](mcp/examples) klasöründe.

**Güncel kalma:** her pazartesi bir GitHub Actions işi tüm skill'leri kaynaklarından yeniden indirir ve değişiklikleri pull request olarak açar; MCP submodule'leri için Dependabot aynısını yapar.

**Lisans:** skill'lerin hepsi kendi yazarlarına aittir ve kendi lisanslarıyla dağıtılır (her klasörde `LICENSE` ve `UPSTREAM.md` var). Bu repo için yazılan script'ler ve dokümanlar MIT lisanslıdır.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:f97316,45:1e3a8a,100:0f172a&height=110&section=footer" width="100%" alt=""/>
</p>
