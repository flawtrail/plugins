# Example plugins

Small plugins to read, try and start your own from. The built files are in [`plugins/`](../plugins).

| Example | What it does | What it shows |
|---|---|---|
| [Loose ends](loose-ends) | Finds empty sections and notes such as "TODO" in a finding | A panel, a check before QA, a setting, and tests |

Looking for something with buttons, screens, imports or tools for AI agents? The [Example](https://github.com/flawtrail/flawtrail/tree/main/plugins/example) that comes with Flawtrail uses every feature once.

## What is in one

```
loose-ends/
  plugin.json          what it is, what it asks for, where it appears
  src/server.ts        all of its code
  test/plugin.test.ts  its tests, in the same sandbox that Flawtrail uses
  README.md            what administrators read before they install it
  icon.svg             its own icon
  screenshots/         the pictures in the README
```

## Start your own from it

The tools for plugins are part of Flawtrail's source, so you need a copy of that beside this one, with Node 24 and pnpm:

```sh
git clone https://github.com/flawtrail/plugins
git clone https://github.com/flawtrail/flawtrail
cd flawtrail && pnpm install

cp -r ../plugins/examples/loose-ends plugins/my-plugin
```

In `plugins/my-plugin/plugin.json`, change `id`, `name`, `publisher` and `source`. Then:

```sh
pnpm plugin check plugins/my-plugin                                # what it asks for
pnpm --filter @flawtrail/plugins exec vitest run my-plugin         # its tests
pnpm plugin build plugins/my-plugin                                # the file to install
```

An administrator installs that file under **Settings → Plugins → Install from a file**, once **Allow your own plugins** is on under **Rules**. The [guide](https://github.com/flawtrail/flawtrail/blob/main/docs/PLUGIN-DEVELOPMENT.md) has everything a plugin can do.
