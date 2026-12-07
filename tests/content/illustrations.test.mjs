import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { chapters, references } from "../../webpage/scripts/chapters.js";
import { illustrations, illustrationPath } from "../../webpage/scripts/illustrations.js";
import { eras } from "../../webpage/scripts/eras.js";
import { renderIllustration, renderSoundcheckHeader } from "../../webpage/tools/illustration-art.mjs";
import { renderIllustrations } from "../../webpage/tools/render-illustrations.mjs";

const root = resolve(import.meta.dirname, "../..");

test("each chapter embeds its own original illustration as a normal README image", async () => {
  assert.equal(illustrations.length, chapters.length);
  assert.equal(new Set(illustrations.map(item => item.id)).size, illustrations.length);
  for (const chapter of chapters) {
    const matching = illustrations.filter(item => item.document === chapter.path);
    assert.equal(matching.length, 1, chapter.path);
    const [illustration] = matching;
    assert.equal(illustration.era, chapter.era);
    assert.ok(illustration.description.length > 60);
    const markdown = await readFile(resolve(root, chapter.path), "utf8");
    const images = [...markdown.matchAll(/!\[([^\]]+)\]\(([^)\s]+)\)/g)];
    const path = resolve(root, illustrationPath(illustration.id, "light"));
    const embedded = images.filter(match => resolve(root, dirname(chapter.path), match[2]) === path);
    assert.equal(embedded.length, 1, chapter.path);
    assert.ok(embedded[0][1].length > 25, "README images need meaningful alternative text.");
  }
  for (const document of [...chapters, ...references]) {
    const markdown = await readFile(resolve(root, document.path), "utf8");
    assert.doesNotMatch(markdown, /^```mermaid\b/m, document.path);
  }
});

test("the tool-first artwork includes setup and keeps technical relationships accurate", () => {
  const text = id => renderIllustration(id, "light").replace(/<[^>]+>/g, " ");
  assert.match(text("journey"), /七個課程章節/);
  assert.match(text("journey"), /設定/);
  assert.doesNotMatch(text("journey"), /OPTIONAL SIDE ROUTE|Deploy & clean up|Requires cost approval/);
  for (const id of ["journey", "workflow", "investigation", "plan"]) {
    assert.doesNotMatch(text(id), /baseline|inspect source|preserve stored values|compare selected records/i);
  }
  assert.match(text("investigation"), /需要時編輯/);
  assert.match(text("investigation"), /新增需求是選用的/);
  assert.match(text("plan"), /01\s+提出計畫請求/);
  assert.match(text("plan"), /02\s+檢視選項/);
  assert.match(text("plan"), /03\s+檢查計畫/);
  assert.doesNotMatch(text("plan"), /Instruction: Build and run|02  Instruction/);
  assert.match(text("plan"), /執行前先檢查/);
  assert.match(text("architecture"), /控制器選取 Razor 檢視/);
  assert.match(text("architecture"), /檢視不會直接查詢資料庫/);
  assert.match(text("azure"), /從 EF Core 模型建立結構描述並新增示範種子資料/);
});

test("soundcheck headers are generated for both modes without external or animated artwork", async () => {
  for (const [mode, file] of [["light", eras.soundcheck.art], ["dark", eras.soundcheck.artDark]]) {
    const svg = renderSoundcheckHeader(mode);
    assert.equal((await readFile(resolve(root, "webpage/seasons/classic/assets", file), "utf8")).trim(),
      svg.trim().replace(/[ \t]+$/gm, ""));
    assert.match(svg, /SOUND/);
    assert.match(svg, /CHECK/);
    assert.ok(svg.includes(eras.soundcheck[mode].paper));
    assert.doesNotMatch(svg, /<image|<script|<animate|(?:href|src)=["']https?:|1960s|1970s/);
  }
});

test("saved image variants exactly match their artwork and shared palettes", async () => {
  await renderIllustrations({ check: true });
  for (const illustration of illustrations) {
    for (const mode of ["light", "dark"]) {
      const saved = await readFile(resolve(root, illustrationPath(illustration.id, mode)), "utf8");
      assert.doesNotMatch(saved, /[ \t]+$/m, "Generated images must not contain trailing whitespace.");
    }
    const variants = ["light", "dark"].map(mode => {
      const svg = renderIllustration(illustration.id, mode);
      assert.match(svg, /<svg\b/);
      assert.match(svg, /viewBox=/);
      assert.match(svg, /<title\b/);
      assert.match(svg, /<desc\b/);
      assert.ok(svg.includes(eras[illustration.era][mode].ink));
      assert.doesNotMatch(svg, /<(?:script|foreignObject|image)\b|\son\w+=/i);
      assert.doesNotMatch(svg, /(?:href|src)=["']https?:/i);
      assert.ok(svg.length < 150_000, "Keep illustrations lightweight.");
      return svg;
    });
    assert.notEqual(variants[0], variants[1]);
  }
});

test("illustration selection rejects unknown IDs and themes", () => {
  assert.throws(() => illustrationPath("../private", "light"), /未知的插圖/);
  assert.throws(() => illustrationPath("journey", "sepia"), /未知的色彩模式/);
  assert.throws(() => renderIllustration("../private", "light"));
  assert.throws(() => renderIllustration("journey", "sepia"));
});

test("Halloween headers are distinct and generated for every stop in both modes", async () => {
  const { default: halloween } = await import("../../webpage/seasons/halloween/season.js");
  const { renderHalloweenHeader } = await import("../../webpage/seasons/halloween/art.mjs");
  assert.equal(new Set(Object.values(halloween.eras).map(era => era.scene)).size, Object.keys(halloween.eras).length);
  const variants = new Set();
  for (const [id, era] of Object.entries(halloween.eras)) {
    for (const [mode, file] of [["light", era.art], ["dark", era.artDark]]) {
      const svg = renderHalloweenHeader(id, mode);
      assert.equal((await readFile(resolve(root, "webpage/seasons/halloween/assets", file), "utf8")).trim(), svg.trim());
      assert.ok(svg.includes(`data-scene="${era.scene}"`));
      assert.ok(svg.includes(era[mode].a));
      assert.ok(svg.includes(era[mode].c));
      assert.ok(svg.includes(`data-theme="${mode}"`));
      assert.doesNotMatch(svg, /<script|<image|<animate|(?:href|src)=["']https?:/i);
      variants.add(svg);
    }
  }
  assert.equal(variants.size, Object.keys(halloween.eras).length * 2);
});

test("Halloween lesson illustrations cover every lesson illustration in both modes", async () => {
  const { default: halloween } = await import("../../webpage/seasons/halloween/season.js");
  for (const illustration of illustrations) {
    for (const mode of ["light", "dark"]) {
      const svg = await readFile(resolve(root, `webpage/seasons/halloween/illustrations/${illustration.id}-${mode}.svg`), "utf8");
      assert.ok(svg.includes(halloween.eras[illustration.era][mode].ink));
      assert.doesNotMatch(svg, /<script|<image|<animate|(?:href|src)=["']https?:/i);
    }
  }
});

test("winter holiday diagrams are generated in their season palettes", async () => {
  for (const id of ["thanksgiving", "christmas", "new-year"]) {
    const { default: season } = await import(`../../webpage/seasons/${id}/season.js`);
    const { renderIllustration } = await import(`../../webpage/seasons/${id}/illustration-art.mjs`);
    for (const illustration of illustrations) {
      for (const mode of ["light", "dark"]) {
        const svg = renderIllustration(illustration.id, mode);
        assert.ok(svg.includes(season.eras[illustration.era][mode].ink), `${id}: ${illustration.id} ${mode} palette`);
        assert.doesNotMatch(svg, /<(?:script|foreignObject|image)\b|\son\w+=/i);
      }
    }
  }
});

test("winter holiday decorations leave lesson labels, descriptions, and directional arrows intact", async () => {
  const content = svg => ({
    words: [...svg.matchAll(/<(title|desc|tspan)\b[^>]*>([^<]*)<\/\1>/g)].map(match => match[2]),
    arrows: [...svg.matchAll(/<path d="([^"]+)"[^>]* marker-end="([^"]+)"/g)].map(match => match.slice(1, 3))
  });
  for (const pack of ["thanksgiving", "christmas", "new-year"]) {
    const { renderIllustration: holidayArt } = await import(`../../webpage/seasons/${pack}/illustration-art.mjs`);
    for (const { id } of illustrations) for (const mode of ["light", "dark"]) {
      const decorated = holidayArt(id, mode);
      assert.match(decorated, /<g aria-hidden="true">/);
      assert.deepEqual(content(decorated), content(renderIllustration(id, mode)), `${pack}: ${id} ${mode}`);
      assert.doesNotMatch(decorated, /<animate|<image|(?:href|src)=["']https?:/i);
    }
  }
});
