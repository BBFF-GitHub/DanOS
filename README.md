# DanOS 🖥️

Your personal command centre. Built with React + Vite.

## Phase 1 includes
- **Dashboard** — glanceable overview of everything
- **Calendar** — events, birthdays, football matches, reminders
- **Ideas Wall** — sticky notes, tagged and filterable
- **Shopping** — multiple lists, tick items off as you shop
- **Pick-me-up** — Bible verses, quotes, messages from loved ones

## Getting started

### Requirements
- [Node.js](https://nodejs.org/) v22 or higher
- [Python](https://www.python.org/downloads/) 3.11 or higher, for the Strava, PSN and My Grounds servers

### Run locally

Double-click `run.cmd`, then open http://localhost:5173. The first run also installs everything, so it takes a little longer.

It starts these together in one window, with each line labelled. Ctrl+C stops them all. If one of the Python servers stops, the rest carry on.

| Label | What | Address |
|---|---|---|
| `web` | DanOS itself | http://localhost:5173 |
| `strava` | Strava sync, for the Fitness page | http://localhost:5858 |
| `psn` | Trophy sync, for the PlayStation page | http://localhost:5757 |
| `grounds` | My Grounds import, for the 92 Club page | http://localhost:5959 |

To run just one, use `npm run web`, `npm run strava`, `npm run psn` or `npm run grounds`.

All data is saved to your browser's localStorage — it persists between sessions on the same machine.

## Coming in future phases
- Phase 2: Wheel of Decide, 92 Club tracker, House reno to-dos, Coaching & quals, App links
- Phase 3: Fitness (Strava/Apple Activity), Workout guide, F1 Sim race tracker
- Phase 4: Finance dashboard, PlayStation trophy tracker

## Future: upgrading to a proper backend
The app is structured so swapping localStorage for a C# Web API + MySQL backend is straightforward.
Each `useLocalStorage` call in `src/hooks/useSavedData.js` can be replaced with API calls — the rest of the components don't need to change.
