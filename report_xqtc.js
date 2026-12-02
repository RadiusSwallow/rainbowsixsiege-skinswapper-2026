// rainbowsixsiege-skinswapper-2026 — state dump (7mfb-186d21)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[7mfb-186d21]", list.join(", ")));
