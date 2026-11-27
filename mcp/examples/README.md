# Example `.mcp.json` files

Copy one into the root of a project as `.mcp.json` and Claude Code picks the servers up for everyone who opens that project. `${VAR}` and `${VAR:-default}` are read from your environment, so keys never live in the file.

| File | For | Needs |
|---|---|---|
| [`starter.mcp.json`](starter.mcp.json) | any project | Node.js, [uv](https://docs.astral.sh/uv/), optional `CONTEXT7_API_KEY` |
| [`laravel.mcp.json`](laravel.mcp.json) | Laravel apps (uses the same variable names as `.env`; export them in your shell first) | `composer require laravel/boost --dev`, MySQL/MariaDB |
| [`mobile.mcp.json`](mobile.mcp.json) | React Native / Flutter | an emulator, simulator or device; optional `FIGMA_API_KEY` |
| [`game-dev.mcp.json`](game-dev.mcp.json) | Godot and Blender | `GODOT_PATH`, Blender with the add-on from `uvx mcp-for-blender setup` |

Unity is configured from inside the editor instead: **Window → MCP for Unity → Configure All Detected Clients**.

On native Windows, change `"command": "npx"` to `"command": "cmd"` and put `"/c", "npx"` at the start of `args`.
