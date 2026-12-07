import { sceneEras } from "../scene-pack.js";

const brass = {
  light: {
    paper: "#f4e7c9", surface: "#fffdf4", soft: "#f7edd6", ink: "#202944", muted: "#575a69",
    accent: "#34396d", accentText: "#ffffff", selected: "#303662", selectedText: "#fff6da",
    a: "#584985", b: "#ba8135", c: "#efcb77", line: "#aaa193"
  },
  dark: {
    paper: "#191c35", surface: "#242740", soft: "#30344f", ink: "#fff3d4", muted: "#d3cbbe",
    accent: "#f4cb7a", accentText: "#26223b", selected: "#504b79", selectedText: "#fff6da",
    a: "#9184bd", b: "#d79a4c", c: "#f2d284", line: "#878196"
  }
};
const neon = {
  light: {
    paper: "#dcefed", surface: "#f7fffd", soft: "#e7f4f3", ink: "#19354a", muted: "#425e67",
    accent: "#00656c", accentText: "#ffffff", selected: "#12626d", selectedText: "#effffe",
    a: "#167d87", b: "#b35b9e", c: "#bee5ed", line: "#87a5ac"
  },
  dark: {
    paper: "#102434", surface: "#163140", soft: "#204151", ink: "#eff9ff", muted: "#bfd8df",
    accent: "#86e1de", accentText: "#102939", selected: "#185f69", selectedText: "#effffe",
    a: "#63bcbf", b: "#dc8abe", c: "#c5eaf2", line: "#668c98"
  }
};
// Object keys are the workshop's fixed layout slots, not the decades in the party album.
const eras = sceneEras("new-year", {
  "1960s": ["sock-hop", "1950年代：賓治碗旁的紙皇冠", brass],
  "1970s": ["record-hop", "1960年代：唱片機周圍的雛菊", neon],
  soundcheck: ["disco", "1970年代：大鞋子。更大的鏡面球。", brass],
  "1980s": ["cassette-karaoke", "1980年代：一台手提音響、一支麥克風、沒有伴唱", neon],
  "1990s": ["inflatable-alien", "1990年代：充氣外星人坐到好椅子", brass],
  "2000s-2010s": ["cd-curtain", "2000年代：服裝規定是跟 CD 搭就好", neon],
  "2020s": ["photo-booth", "2010年代：為拍照亭挑一副鬍子", brass],
  "1950s": ["party-favors", "1950年代：那盒剩下的派對小禮物", brass],
  workbench: ["rosette-table", "薄紙、麻繩，和最後一朵紙花飾", neon],
  briefing: ["video-party", "2020年代：貓咪加入視訊倒數", neon],
  "2050s": ["zero-gravity-disco", "2050年代：沒人把迪斯可球綁好", brass]
});

export default {
  id: "new-year", name: "午夜混音帶", eras, illustrations: true,
  hero: { art: eras["1960s"].art, artDark: eras["1960s"].artDark },
  copy: {
    navDescription: "從襪子舞會出發。每場派對跳十年。",
    footer: "紙帽可以繼續戴著。",
    sampleKicker: "來自派對小禮物盒",
    futureKicker: "無重力中的午夜"
  }
};
