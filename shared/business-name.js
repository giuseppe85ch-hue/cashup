// Shared by ReputaAI and LocalPost; no storage or network.
const CashupBusinessName = (() => {
  function normalize(value) { return String(value || "").trim(); }
  function requireName(value) {
    const name = normalize(value);
    if (!name) throw new Error("Inserisci il nome dell'attività.");
    return name;
  }
  return { normalize, requireName };
})();
if (typeof module !== "undefined" && module.exports) module.exports = CashupBusinessName;
