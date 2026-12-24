# Contributing to Bogotown

Thanks for helping. Changes come in through pull requests, and the maintainer reviews and merges them.

1. Fork the repo and create a branch.
2. Change one thing per pull request.
3. Run `node source/probar.mjs`. If you touched the map or the modules in `dist/`, run `node source/al_dia.mjs` first.
4. In the pull request, say what changes, how you tested it and on what device. If it is something you can see, add a before and after screenshot.

You can write issues and pull requests in English or Spanish.

## What to take care of

- **Performance.** The city is built while the player moves. If you add geometry, say how heavy it is.
- **Sources.** Any new data, model, texture or sound needs a license that lets us use it, and a line in [CREDITS.md](CREDITS.md). Do not add photos, maps or models without permission.
- **Language.** Code and comments are in Spanish. Text the player reads goes through `tr()` and has its translation in `dist/ingles.js`.
- **Children.** They cannot be harmed in the game. Do not place them where there are cars or bullets.
- **Generated files.** Some of the data in `dist/` comes from a script in `source/`. Change the script, not the result.

Merged pull requests are published at [bogo.town](https://bogo.town). What you contribute is released under the project's MIT license.
