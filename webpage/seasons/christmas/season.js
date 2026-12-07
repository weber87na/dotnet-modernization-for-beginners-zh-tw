const holly = {
  light: {
    paper: "#e5efdf", surface: "#fffdf6", soft: "#f6e8df", ink: "#17382e", muted: "#465f50",
    accent: "#9b203b", accentText: "#ffffff", selected: "#9b203b", selectedText: "#ffffff",
    a: "#277052", b: "#d34947", c: "#edbb66", line: "#89a698"
  },
  dark: {
    paper: "#102821", surface: "#17362c", soft: "#234638", ink: "#fff4db", muted: "#c5d5bf",
    accent: "#ffa3a5", accentText: "#3d1420", selected: "#90263e", selectedText: "#fff7eb",
    a: "#69b991", b: "#ef7678", c: "#ebc57a", line: "#678f7b"
  }
};
const frost = {
  light: {
    paper: "#dcedfa", surface: "#fcfeff", soft: "#e7f3ff", ink: "#142f51", muted: "#405d76",
    accent: "#164d91", accentText: "#ffffff", selected: "#164d91", selectedText: "#ffffff",
    a: "#4588be", b: "#86c6e5", c: "#c8e9f8", line: "#83a6bf"
  },
  dark: {
    paper: "#102341", surface: "#172e4b", soft: "#203e5d", ink: "#f1f9ff", muted: "#c1d9ee",
    accent: "#a6dbff", accentText: "#102947", selected: "#245790", selectedText: "#f4fbff",
    a: "#72afd7", b: "#abdced", c: "#d8efff", line: "#6d8fa8"
  }
};

const makeEra = (id, label, scene, heading, interfaceFont, radius, control, colors) => ({
  label, scene,
  art: `christmas-${id}-light.webp`,
  artDark: `christmas-${id}-dark.webp`,
  heading, interface: interfaceFont, radius, control, ...colors
});

const eras = {
  workbench: makeEra("workbench", "給合板馴鹿上一層斑點", "yard-workbench",
    '"Courier New", Consolas, monospace', 'Verdana, Tahoma, sans-serif', "0px", "2px",
    holly),
  "1960s": makeEra("1960s", "圍著圍巾的紅鶴", "yard-flamingos",
    'Georgia, "Times New Roman", serif', '"Trebuchet MS", Verdana, sans-serif', "4px", "5px",
    holly),
  "1970s": makeEra("1970s", "薄荷草坪小火車", "yard-train",
    '"Palatino Linotype", "Book Antiqua", Palatino, serif', '"Trebuchet MS", Verdana, sans-serif', "18px", "8px",
    holly),
  soundcheck: makeEra("soundcheck", "誰把燈串收成這樣？", "yard-tangle",
    'Georgia, "Times New Roman", serif', '"Trebuchet MS", Verdana, sans-serif', "10px", "7px",
    frost),
  "1980s": makeEra("1980s", "吹塑雪人一家", "yard-snowmen",
    '"Courier New", Consolas, monospace', '"Trebuchet MS", Verdana, sans-serif', "0px", "2px",
    holly),
  "1990s": makeEra("1990s", "被燈串纏住的馴鹿", "yard-reindeer",
    '"Palatino Linotype", "Book Antiqua", Palatino, serif', '"Trebuchet MS", Verdana, sans-serif', "3px", "4px",
    frost),
  "2000s-2010s": makeEra("2000s-2010s", "兩層樓高的充氣企鵝", "yard-penguin",
    '"Trebuchet MS", Verdana, sans-serif', '"Trebuchet MS", Verdana, sans-serif', "10px", "6px",
    holly),
  "2020s": makeEra("2020s", "戴耳罩的恐龍", "yard-dinosaur",
    '"Trebuchet MS", Verdana, sans-serif', 'system-ui, -apple-system, "Segoe UI", sans-serif', "20px", "10px",
    frost),
  briefing: makeEra("briefing", "賞燈之旅從郵箱出發", "yard-map",
    '"Trebuchet MS", Verdana, sans-serif', '"Trebuchet MS", Verdana, sans-serif', "6px", "6px",
    holly),
  "1950s": makeEra("1950s", "手繪合板雪人", "yard-cutout",
    'Georgia, "Times New Roman", serif', '"Trebuchet MS", Verdana, sans-serif', "2px", "3px",
    holly),
  "2050s": makeEra("2050s", "雪人的一小步", "yard-moon",
    '"Trebuchet MS", Verdana, sans-serif', '"Trebuchet MS", Verdana, sans-serif', "40px", "12px",
    frost)
};

export default {
  id: "christmas",
  name: "金蔥巷",
  eras,
  hero: {
    art: "christmas-1960s-light.webp",
    artDark: "christmas-1960s-dark.webp"
  },
  illustrations: true,
  copy: {
    navDescription: "跟著燈光，從一戶前院走到下一戶。",
    footer: "最後回家的人，記得拔掉企鵝的插頭。",
    sampleKicker: "來自鄰里相簿",
    futureKicker: "從月球看出去的景色"
  }
};
