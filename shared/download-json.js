// Shared JSON export helper for CASHUP browser workspaces.
const CashupJsonDownload = (() => {
  function download(data, filename, environment) {
    const host = environment || (typeof window !== "undefined" ? window : null);
    if (!host || !host.document || !host.URL || typeof host.Blob !== "function") {
      throw new Error("Esportazione JSON non disponibile in questo contesto.");
    }
    const blob = new host.Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = host.URL.createObjectURL(blob);
    try {
      const anchor = host.document.createElement("a");
      anchor.href = url;
      anchor.download = String(filename || "cashup-export.json");
      anchor.click();
      return true;
    } finally {
      host.URL.revokeObjectURL(url);
    }
  }
  return { download };
})();
if (typeof module !== "undefined" && module.exports) module.exports = CashupJsonDownload;
