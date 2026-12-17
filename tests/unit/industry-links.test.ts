import test from "node:test";
import assert from "node:assert/strict";
import { INDUSTRY_SLUGS } from "../../src/lib/content-schema.ts";
import { resources, resourcesForIndustry } from "../../src/data/resources.ts";

test("resource industries are known industry slugs, each listed once", () => {
  for (const resource of resources) {
    for (const slug of resource.industries) {
      assert.ok(INDUSTRY_SLUGS.includes(slug), `${resource.id}: unknown industry ${slug}`);
    }
    assert.equal(new Set(resource.industries).size, resource.industries.length, resource.id);
  }
});

test("every industry page has Useful Links, in the resources sheet's order", () => {
  for (const slug of INDUSTRY_SLUGS) {
    const links = resourcesForIndustry(slug);
    assert.ok(links.length > 0, `${slug} has no useful links`);
    assert.ok(links.every((resource) => resource.industries.includes(slug)));
    const positions = links.map((resource) => resources.indexOf(resource));
    assert.deepEqual(
      positions,
      [...positions].sort((a, b) => a - b),
    );
  }
});

test("resources whose address no longer works are not shown anywhere", async () => {
  const { allResources } = await import("../../src/data/resources.ts");
  const { isBrokenLink } = await import("../../src/data/broken-links.ts");
  const hidden = allResources.filter((resource) => isBrokenLink(resource.url)).map((r) => r.id);
  assert.ok(hidden.length > 0);
  for (const resource of resources) assert.ok(!hidden.includes(resource.id), resource.id);
  for (const resource of resources) assert.ok(!isBrokenLink(resource.url), resource.id);
});
