// Works out whether one country's plugs fit another country's sockets

// Which other socket types a plug fits, besides its own
const alsoFits = {
  A: ["B"],
  C: ["E", "F", "H", "J", "K", "L", "N"],
  E: ["C", "K"], // C isn't strictly true, but covers edge cases like Réunion to Belgium
  F: ["C", "K"],
};

// Adapters you can buy, as [plugs they accept, sockets they go into]. The first match wins.
const adapters = [
  ["G", "A"],
  ["ABCDEFHJKLN", "A"],
  ["ABCDEFGHJKLN", "B"],
  ["ABCDEFGHJKLN", "CJKN"],
  ["ABCDEFGHJKLN", "D"],
  ["ABCDEFGHJKLN", "EF"],
  ["ABCDEFGHJKLN", "G"],
  ["ABCDEFGHJKLN", "H"],
  ["ABCDEFGHJKLN", "I"],
  ["ABCDEFGHJKLN", "L"],
  ["ABCDEFGHJKLN", "M"],
  ["M", "G"],
  ["M", "CEFJKN"],
  ["M", "I"],
];

const fits = (plug, socket) => plug === socket || (alsoFits[plug] || []).includes(socket);

export function compare(from, to) {
  const pairs = from.plugs.flatMap((plug) => to.plugs.map((socket) => [plug, socket]));
  const mismatches = pairs.filter(([plug, socket]) => !fits(plug, socket));

  const needed = new Map();
  for (const [plug, socket] of mismatches) {
    const adapter = adapters.find(([plugs, sockets]) => plugs.includes(plug) && sockets.includes(socket));
    if (!adapter) continue;
    if (!needed.has(adapter)) needed.set(adapter, { from: new Set(), to: new Set() });
    needed.get(adapter).from.add(plug);
    needed.get(adapter).to.add(socket);
  }

  let match = "partial-match";
  if (mismatches.length === 0) match = "exact-match";
  else if (mismatches.length === pairs.length) match = "no-match";

  return {
    match,
    adapters: [...needed.values()].map((a) => ({ from: [...a.from], to: [...a.to] })),
  };
}

// Mains is either about 110V or about 230V, so compare the hundreds
export const needsConverter = (from, to) =>
  Math.floor(from.voltages[0] / 100) !== Math.floor(to.voltages[0] / 100);
