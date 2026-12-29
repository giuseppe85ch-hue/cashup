"use strict";

function isTrustedHttpsUrl(candidate, trustedOrigin) {
  try {
    const actual = new URL(String(candidate || ""));
    const expected = new URL(String(trustedOrigin || ""));
    return actual.protocol === "https:" &&
      expected.protocol === "https:" &&
      actual.origin === expected.origin;
  } catch (_) {
    return false;
  }
}

module.exports = { isTrustedHttpsUrl };
