# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

Run npm and the project scripts in the DevContainer. Run git on the host.

```bash
# Start the container
devcontainer up --workspace-folder .

# Install the dependencies from the lockfile
devcontainer exec --workspace-folder . npm ci

# Build, test, and lint
devcontainer exec --workspace-folder . npm run buildTS
devcontainer exec --workspace-folder . npm test
devcontainer exec --workspace-folder . npx biome ci .

# Generate the demo page and the API document. The demo imports the output of buildTS
devcontainer exec --workspace-folder . npm run demo
devcontainer exec --workspace-folder . npm run typedocs

# Serve docs/demo on container port 3000
devcontainer exec --workspace-folder . npm run server
```

`docker port <container> 3000` prints the host port of the demo server.

Each worktree has its own DevContainer. In a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.
