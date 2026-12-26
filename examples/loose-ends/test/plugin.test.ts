import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { closeSandboxes, testPlugin, type TestOptions } from "@flawtrail/plugin-kit/testing";

// The plugin is built and runs in the real sandbox. Only the findings are made up.
const folder = fileURLToPath(new URL("..", import.meta.url));
afterAll(closeSandboxes);

const DONE = {
  id: "f1",
  title: "Any shop can read the payouts of other shops",
  description: "The API doesn't check whose payout it is.",
  impact: "Somebody with a shop of their own can read what all the others earn.",
  steps: "1. Sign in as shop A\n2. Ask for a payout of shop B",
  recommendation: "Check in the API that the payout belongs to the shop.",
  released: false,
  state: "draft",
  canEdit: true,
};
const plugin = (finding: object = {}, options: TestOptions = {}) => testPlugin(folder, { person: { id: "u1", name: "Ada" }, findings: [{ ...DONE, ...finding }], ...options });
const check = async (finding: object, options?: TestOptions) => ((await (await plugin(finding, options)).check("looseEnds", { engagementId: "e1", findingId: "f1" })) as { message: string }[]).map((r) => r.message);

describe("what it finds", () => {
  it("is nothing in a finding that is done", async () => {
    expect(await check({})).toEqual([]);
  });
  it("is a section that is empty", async () => {
    expect(await check({ impact: "", recommendation: " \n" })).toEqual(["Impact is empty.", "Recommendation is empty."]);
  });
  it("is a note to yourself, also in the title", async () => {
    expect(await check({ title: "TODO better title", steps: "1. Sign in\n2. TBD" })).toEqual(["Title still says “TODO”.", "Steps to reproduce still says “TBD”."]);
  });
  it("isn't part of another word, in small letters or in code", async () => {
    expect(await check({ description: "Open /todo, choose size XXXL and send `TODO`.\n\n```js\n// TODO: check the owner\n```\n\nThat is all." })).toEqual([]);
  });
  it("is what the settings say", async () => {
    expect(await check({ impact: "TODO, ask C++ (Ada?)" }, { settings: { words: "C++, (Ada?), " } })).toEqual(["Impact still says “C++”.", "Impact still says “(Ada?)”."]);
  });
});

describe("the panel", () => {
  it("shows the line a word is on", async () => {
    const p = await plugin({ impact: "They read everything.\nTODO: how many shops are there?" });
    expect(await p.panel("looseEnds", { findingId: "f1" })).toMatchObject({
      blocks: [{ type: "list", items: [{ text: "Impact still says “TODO”", detail: "TODO: how many shops are there?", tone: "warning" }] }],
    });
  });
  it("says so when nothing is left", async () => {
    expect(await (await plugin()).panel("looseEnds", { findingId: "f1" })).toMatchObject({ blocks: [{ type: "note", tone: "success" }] });
  });
  it("stays away from people who can't change the finding", async () => {
    expect(await (await plugin({ impact: "", canEdit: false })).panel("looseEnds", { findingId: "f1" })).toBeNull();
  });
});

it("asks for little, and contacts nothing", async () => {
  expect((await plugin()).manifest).toMatchObject({ permissions: ["read:findings", "read:drafts"], hosts: [] });
});
