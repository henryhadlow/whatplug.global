// Works out whether one country's plugs fit another country's sockets

// Which other socket types a plug fits, besides its own
const alsoFits = {
  A: ["B"],
  C: ["E", "F", "H", "J", "K", "L", "N", "O"],
  // Almost all modern E and F plugs are a hybrid that fits both sockets.
  // C isn't strictly true, but countries listed with C usually have E or F too.
  E: ["C", "F", "K"],
  F: ["C", "E", "K"],
};

const fits = (plug, socket) => plug === socket || (alsoFits[plug] || []).includes(socket);

export function compare(from, to) {
  const pairs = from.plugs.flatMap((plug) => to.plugs.map((socket) => [plug, socket]));
  const mismatches = pairs.filter(([plug, socket]) => !fits(plug, socket));

  let match = "partial-match";
  if (mismatches.length === 0) match = "exact-match";
  else if (mismatches.length === pairs.length) match = "no-match";

  return {
    match,
    plugs: [...new Set(mismatches.map(([plug]) => plug))],
    sockets: [...new Set(mismatches.map(([, socket]) => socket))],
  };
}

// Mains is either about 110V or about 230V, so compare the hundreds
export const needsConverter = (from, to) =>
  Math.floor(from.voltages[0] / 100) !== Math.floor(to.voltages[0] / 100);
