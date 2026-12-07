import { sceneEras } from "../scene-pack.js";

const cider = {
  light: {
    paper: "#f6e2bf", surface: "#fffaf0", soft: "#ffedce", ink: "#3d281b", muted: "#6d513b",
    accent: "#933b17", accentText: "#ffffff", selected: "#833613", selectedText: "#fff8de",
    a: "#995029", b: "#dc7431", c: "#edbf64", line: "#b09470"
  },
  dark: {
    paper: "#2b211c", surface: "#382a21", soft: "#493527", ink: "#fff2d6", muted: "#dfc5a6",
    accent: "#ffb56f", accentText: "#362017", selected: "#833613", selectedText: "#fff8de",
    a: "#c27b50", b: "#ed975b", c: "#f4cd7b", line: "#977557"
  }
};
const orchard = {
  light: {
    paper: "#e5ebd8", surface: "#fffdf2", soft: "#eef2df", ink: "#293a26", muted: "#506246",
    accent: "#85283e", accentText: "#ffffff", selected: "#425e31", selectedText: "#fffbe5",
    a: "#547347", b: "#b34353", c: "#eac074", line: "#98a68a"
  },
  dark: {
    paper: "#20291f", surface: "#2a3629", soft: "#374438", ink: "#fcf4df", muted: "#d1d9bf",
    accent: "#ffa3ad", accentText: "#391724", selected: "#425e31", selectedText: "#fffbe5",
    a: "#90a974", b: "#da7c8b", c: "#e8c67f", line: "#798970"
  }
};

const eras = sceneEras("thanksgiving", {
  // Layout slots stay fixed. The parade starts in the 1950s and setup is its third stop.
  "1960s": ["pie-cutout", "1950年代：小紅推車上的一片合板派", cider, "1950s"],
  "1970s": ["pie-wagon", "1960年代：白牆輪胎上的一整個格紋派", cider, "1960s"],
  soundcheck: ["pumpkin-train", "1970年代：全員登上南瓜列車", orchard, "1970s"],
  "1980s": ["turkey-balloon", "1980年代：兩個沙包，火雞還是起飛了", cider],
  "1990s": ["cranberry-scoop", "1990年代：蔓越莓們落跑了", orchard],
  "2000s-2010s": ["squash-float", "2000年代：南瓜掌舵派盤", cider],
  "2020s": ["electric-pie", "2010年代：火雞開車，南瓜派坐副駕。", orchard],
  "1950s": ["leaf-bunting", "來自遊行剪貼簿：落跑的葉子線軸", cider, "soundcheck"],
  workbench: ["apple-cutout", "合板蘋果上的濕油漆", orchard],
  briefing: ["parade-map", "蘋果箱上的遊行地圖", orchard],
  "2050s": ["orbital-float", "真的會漂浮的派花車", cider]
});

export default {
  id: "thanksgiving", name: "派的遊行", eras, illustrations: true,
  hero: { art: eras["1960s"].art, artDark: eras["1960s"].artDark },
  copy: {
    navDescription: "跟著花車，從小紅推車到電池驅動的南瓜派。",
    footer: "替清理小組留一片。",
    sampleKicker: "來自遊行剪貼簿",
    futureKicker: "軌道上的甜點"
  }
};
