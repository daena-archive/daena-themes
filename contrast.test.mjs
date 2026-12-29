import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const manifest = JSON.parse(readFileSync(new URL("./extension/manifest.json", import.meta.url)));

function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = hex.slice(1).match(/../g).map((pair) => {
    const c = Number.parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("Inkwell only contributes themes", () => {
  assert.equal(manifest.kind, "declarative");
  assert.deepEqual(manifest.capabilities, []);
  assert.deepEqual(manifest.entrypoints, {});
  assert.ok(manifest.themes.length > 0);
  assert.equal(new Set(manifest.themes.map(({ id }) => id)).size, manifest.themes.length);
});

for (const { name, tokens } of manifest.themes) {
  for (const mode of ["light", "dark"]) {
    test(`${name} · ${mode}`, () => {
      const colors = tokens[mode];
      const problems = [];
      function check(foregrounds, backgrounds, minimum = 4.5) {
        for (const fg of foregrounds) {
          for (const bg of backgrounds) {
            const a = luminance(colors[fg]);
            const b = luminance(colors[bg]);
            const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
            if (ratio < minimum) problems.push(`${fg} on ${bg} = ${ratio.toFixed(2)}`);
          }
        }
      }

      check(["ink", "ink-muted", "ink-soft", "ink-faint"], ["surface", "canvas"]);
      check(["ink", "ink-soft", "accent-dark", "accent-text"],
        ["surface", "canvas", "surface-muted", "surface-warm", "surface-subtle", "surface-quiet", "accent-bg"]);
      check(["on-accent", "on-bright-accent"], ["accent-dark", "accent"]);
      check(["rail-text", "rail-text-soft", "rail-text-muted", "rail-text-faint", "rail-accent"], ["rail-bg"]);
      check(["rail-text", "rail-text-soft"], ["rail-surface", "rail-surface-strong", "rail-popover"]);
      check(["rail-accent"], ["rail-surface", "rail-surface-strong"], 3);
      check(["brass-ink"], ["rail-accent", "rail-accent-hover"]);
      for (const tone of ["danger", "info", "success", "warning"]) {
        check([tone], [tone + "-bg", "canvas", "surface"]);
      }
      assert.deepEqual(problems, []);
    });
  }
}
