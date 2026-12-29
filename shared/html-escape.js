// Shared HTML text escaping for CASHUP browser workspaces.
const CashupHtml = (() => {
  function escape(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }
  return { escape };
})();
if (typeof module !== "undefined" && module.exports) module.exports = CashupHtml;
