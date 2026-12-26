# Loose ends

Finds what was left behind in a finding before somebody else reads it: a section that is still empty, or a note to yourself such as "TODO".

![The panel beside a finding, with a TODO in the impact and an empty recommendation](screenshots/panel.png)

- **Beside a finding** it lists what is left, with the line a word is on. Only people who may change the finding see it.
- **Before QA** it warns whoever sends a finding on. It stops nobody.

![The warning before a finding is sent to QA](screenshots/before-qa.png)

Which words it looks for is a setting. Capitals count, and code is left alone.

It changes nothing and contacts nothing. It asks to read findings that are still in triage or QA, because that is where loose ends are.
