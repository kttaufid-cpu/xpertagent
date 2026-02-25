# XpertAgent - Full Automation AI Agent Platform

XpertAgent is a full automation AI agent platform with a modern web GUI built with React, TypeScript, Vite, and Tailwind CSS.

## Architecture

XpertAgent is composed of three core agents:

- **Dispatcher** — Dynamically instantiates and dispatches tasks to different agents
- **Planner** — Generates and rectifies plans, divides tasks into subtasks with milestones
- **Actor** — Conducts actions using tools, collaborates with humans when needed

## Features

- **Autonomy** — Automatically solves tasks without human participation
- **Safety** — All actions run inside a Docker container sandbox
- **Extensibility** — Add new tools and agents easily via the GUI
- **GUI** — Modern web dashboard with real-time agent monitoring
- **Human Cooperation** — Agents can seek human assistance when needed

## Getting Started

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Docker Sandbox

```bash
docker build -t xpertagent/sandbox .
docker run --memory=512m --cpus=1 --network=bridge xpertagent/sandbox
```

## Pages

| Page | Description |
|------|-------------|
| Dashboard | System overview with stats, agent status, recent tasks |
| Agent Chat | Interactive chat to assign tasks to agents |
| Task Manager | View all tasks, subtasks, milestones, and progress |
| Agents | Manage and create AI agents |
| Tools | Enable/disable tools available to agents |
| Action Logs | Complete history of all agent actions |
| Settings | Configure API keys, Docker sandbox, safety preferences |

## Tech Stack

- **Vite** — Build tool
- **React 19** — UI framework
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Styling
- **Zustand** — State management
- **Lucide React** — Icons
