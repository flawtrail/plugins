# Plugins and report themes for Flawtrail

What people running Flawtrail can add from **Settings → Plugins → Browse** and
**Settings → Report themes → Browse**. `catalog.json` lists everything with the
SHA-256 of each file, and `catalog.json.sig` is the keeper's signature on that
list. Flawtrail uses a file only when both fit.

**The official plugins** are here so that a new version of one doesn't wait for a new
Flawtrail. They also come with every Flawtrail, so they can be installed without the internet.
Their code is in [Flawtrail's own repository](https://github.com/flawtrail/flawtrail/tree/main/plugins).

**Everybody else's** plugins and themes are here too. Nobody has shared one yet, so there is
only [an example](examples) to start your own from.

| Official plugin | What it does |
|---|---|
| [Jira](https://github.com/flawtrail/flawtrail/tree/main/plugins/jira) | Creates tickets for released findings and keeps the two in step |
| [GitHub Issues](https://github.com/flawtrail/flawtrail/tree/main/plugins/github-issues) | The same with GitHub issues |
| [GitHub](https://github.com/flawtrail/flawtrail/tree/main/plugins/github) | Links findings to source code and to the pull request that fixes them |
| [Slack](https://github.com/flawtrail/flawtrail/tree/main/plugins/slack) | Posts releases, retests and deadlines in a channel |
| [Microsoft Teams](https://github.com/flawtrail/flawtrail/tree/main/plugins/teams) | The same in a Teams channel |
| [HackerOne](https://github.com/flawtrail/flawtrail/tree/main/plugins/hackerone) | Brings accepted bug bounty reports, and shows where they stand |
| [Bugcrowd](https://github.com/flawtrail/flawtrail/tree/main/plugins/bugcrowd) | The same for submissions on Bugcrowd |
| [Bug bounty](https://github.com/flawtrail/flawtrail/tree/main/plugins/bounty) | For hunters: your reports to HackerOne and Bugcrowd in one place, whose turn it is and what each paid |
| [CVE lookup](https://github.com/flawtrail/flawtrail/tree/main/plugins/cve-lookup) | Severity, likelihood of attacks and known attacks for the CVEs in a finding |
| [More scanners](https://github.com/flawtrail/flawtrail/tree/main/plugins/scanners) | Imports Nmap, testssl.sh and OpenVAS / Greenbone |
| [BloodHound](https://github.com/flawtrail/flawtrail/tree/main/plugins/bloodhound) | Turns BloodHound data into findings and attack paths |
| [Planning](https://github.com/flawtrail/flawtrail/tree/main/plugins/planner) | Who tests what and when, with a warning when somebody is booked twice or away |
| [Markdown export](https://github.com/flawtrail/flawtrail/tree/main/plugins/markdown-export) | Downloads an engagement as Markdown files |
| [Toolbox](https://github.com/flawtrail/flawtrail/tree/main/plugins/toolbox) | Names hashes, decodes text, reads JWTs, all in the browser |
| [Example](https://github.com/flawtrail/flawtrail/tree/main/plugins/example) | Every way to extend Flawtrail, once. A place to start your own from |

## How Flawtrail reads this list

From version 0.1.0-beta.11, Flawtrail reads the list every six hours. It tells administrators
when a plugin they have has a newer version, and changes nothing until one of them allows it.
It sends nothing about the installation. Turn it off under **Settings → Plugins → Sources**, or
for good with `PLUGIN_CATALOG_URL=off`. [More about that](https://github.com/flawtrail/flawtrail/blob/main/docs/PLUGINS.md#the-signed-list).

An older Flawtrail reads it with these two settings, and so does one that reads a copy of this
repository from another address:

```sh
PLUGIN_CATALOG_URL=https://raw.githubusercontent.com/flawtrail/plugins/main/catalog.json
PLUGIN_CATALOG_KEYS=MCowBQYDK2VwAyEAFX1J400G7DaKXNApSh07wICBjglIXdPom/ZMxinXre4=
```

## What the trust means

| Trust | Means |
|---|---|
| Official | Made by the people behind Flawtrail |
| Reviewed | Made by someone else. The keeper looked through this exact version |
| Not reviewed | Listed so it can be found. Nobody has looked at it |

Trust belongs to one version. A new version starts over, and a listed version
never changes: fix a mistake with a new version.

## Share a report theme

1. In Flawtrail, choose **Share this theme** in the theme's menu. It takes your
   company out, puts an invented one in, and saves a file.
2. Add the file to `themes/` in a pull request. That is all: the keeper lists
   it.

Share only what you may pass on. A font needs a licence that allows it (most
bought fonts don't), and so does a picture. Look for your company's name, or a
client's, in the pages Flawtrail shows you before it saves the file.

## Share a plugin

[How to write one](https://github.com/flawtrail/flawtrail/blob/main/docs/PLUGIN-DEVELOPMENT.md)
is in Flawtrail's own guides, and [`examples/`](examples) has a small one to copy, with its
tests. Your source stays in a repository of your own.

1. Build the file with `flawtrail-plugin build --out plugins`.
2. List it: `flawtrail-plugin catalog add catalog.json plugins/<file> --trust unreviewed --notes "What changed"`.
   The list gets the plugin's own icon (`icon.svg` beside its `plugin.json`) too.
3. Open a pull request with both. Say where the source is and which commit the
   file was built from.

Does it use something that only a new Flawtrail has? Say so with `minFlawtrail` in its
`plugin.json`. People with an older one then keep the version they have.

Something in here is harmful? Please don't open an issue: choose **Report a
vulnerability** under the **Security** tab.

## Licences

Each plugin and theme has the licence that the list says. The list and the checks have the
[MIT licence](LICENSE).

## For the keeper

The checks on a pull request read the files and never run them. They can't tell
whether a plugin is honest, or whether somebody may give a font away.

Before you merge a **theme**:

1. Read what the check wrote about it: its company, fonts, pictures,
   components, and addresses in its code.
2. Import the file in a Flawtrail of your own and look at every page. Is a real
   company in it, or a picture that isn't theirs to share?
3. Check that each font's licence is what the file says.
4. List it: `flawtrail-plugin catalog add catalog.json themes/<file> --trust reviewed --notes "First version"`.

Before you merge a **plugin**:

1. Check out the source at the commit the author named, build it, and compare
   the SHA-256.
2. Read the code in the file. Does it use everything it asks for? Does it send
   anything the README doesn't mention? Could its name or icon pass for
   somebody else's?
3. Set the trust you can stand for: run `catalog add` again with `--trust reviewed`.

After merging, sign on your own computer and push the list with its signature:

```sh
flawtrail-plugin catalog sign catalog.json --key signing.pem
```

The key never belongs in this repository or in its automation: whoever has it
decides what every Flawtrail that reads this list may install. A signature is good
for 90 days, so sign again before then even when nothing changed. A weekly check in this
repository fails when 45 days are left, and GitHub writes to you about it.

New versions of the official plugins are listed and signed in one go, from Flawtrail's own
repository: [how](https://github.com/flawtrail/flawtrail/blob/main/docs/RELEASING.md#publish-a-new-version-of-a-plugin).

Something harmful got in, or something nobody may share? Withdraw it, sign and
push. Every Flawtrail that reads the list stops that version of a plugin by
itself. A theme can't do harm by itself, so there Flawtrail tells the people who
use it and stops offering it.

```sh
flawtrail-plugin catalog withdraw catalog.json <id> <version> --reason "What is wrong"
flawtrail-plugin catalog withdraw catalog.json <id> <version> --reason "What is wrong" --theme
```
