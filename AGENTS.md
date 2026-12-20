# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

Run pnpm and the project scripts in the DevContainer. Run git on the host.

```bash
# Start the container
devcontainer up --workspace-folder .

# Install the dependencies from the lockfile
devcontainer exec --workspace-folder . pnpm install --frozen-lockfile

# Build, test, and lint
devcontainer exec --workspace-folder . pnpm run buildTS
devcontainer exec --workspace-folder . pnpm test
devcontainer exec --workspace-folder . pnpm exec biome ci .

# Generate the demo page and the API document. The demo imports the output of buildTS
devcontainer exec --workspace-folder . pnpm run demo
devcontainer exec --workspace-folder . pnpm run typedocs

# Start the demo dev server on container port 3000. It imports the output of buildTS
devcontainer exec --workspace-folder . pnpm run server
```

`docker port <container> 3000` prints the host port of the demo server.

Each worktree has its own DevContainer. In a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.
