# Specs

**Every feature comes with its spec.** The spec says what the player gets, how it works and how we know it is done, before the code is written. It lives here, next to the code, and stays as the record of why the feature is the way it is.

| Needs a spec | Does not |
| --- | --- |
| Something new to do, see or use in the game | Bug fixes |
| A change to how an existing feature works | Speed improvements that look the same |
| A new system other features will build on | New buildings and places that follow the steps in `AGENTS.md` |

## How it works

1. Look at the index below and at the open pull requests, so you do not repeat something.
2. Copy `_template.md` to `specs/my-feature.md` and add a line to the index. English or Spanish, whichever you prefer.
3. Agree on the spec before building. For something large, open an issue or a pull request with only the spec.
4. Build it. If a decision changes along the way, change the spec in the same pull request.
5. Link the spec in the pull request and update its status here.

## Index

| Spec | What it is | Status |
| --- | --- | --- |
| [Map with place icons](mapa.md) | Full screen map, with an icon and a legend for each kind of place | In review, [#181](https://github.com/juliannunezbarrero/bogotown/pull/181) |
| [Tejo](tejo.md) | Play tejo in a real Bogotá venue, against rivals and for in-game money | In review, [#182](https://github.com/juliannunezbarrero/bogotown/pull/182) |
| [Tejo ranking](tejo-ranking.md) | Weekly ranking with a nickname, no account | In review, [#183](https://github.com/juliannunezbarrero/bogotown/pull/183) |

Status: **Draft** (being written), **Agreed** (ready to build), **Building**, **In review** (its pull request is open), **Live** (on bogo.town) or **Dropped** (and why).
