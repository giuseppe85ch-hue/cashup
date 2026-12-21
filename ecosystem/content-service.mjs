/**
 * CASHUP shared content primitives.
 * Browser-safe helpers used by every sector workspace and global search.
 * Cloud access remains owner-scoped in the calling page; this module never
 * embeds credentials or bypasses Supabase RLS.
 */
export function escapeContentHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

export function normalizeContentRecord(record, moduleKey) {
  if (!record || typeof record !== "object" || Array.isArray(record)) return null;
  const title = String(record.title ?? "").trim().slice(0, 180);
  if (!title) return null;
  const type = String(record.type ?? record.record_type ?? "").trim().slice(0, 100);
  const description = String(record.description ?? "").slice(0, 5000);
  const createdAt = String(record.createdAt ?? record.created_at ?? new Date().toISOString());
  const updatedAt = String(record.updatedAt ?? record.updated_at ?? createdAt);
  return {
    id: String(record.id ?? ""),
    module_key: String(record.module_key ?? moduleKey ?? ""),
    module_name: String(record.module_name ?? ""),
    type,
    title,
    description,
    status: String(record.status ?? "draft"),
    createdAt,
    updatedAt,
    origin: record.origin === "cloud" ? "cloud" : "locale"
  };
}

export function readLocalContent(storage, moduleKey) {
  try {
    const raw = storage?.getItem("cashup_workspace_" + moduleKey);
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(record => normalizeContentRecord(record, moduleKey)).filter(Boolean);
  } catch {
    return [];
  }
}

export function writeLocalContent(storage, moduleKey, records) {
  try {
    if (!storage || !Array.isArray(records)) return false;
    const safe = records.map(record => normalizeContentRecord(record, moduleKey)).filter(Boolean);
    storage.setItem("cashup_workspace_" + moduleKey, JSON.stringify(safe));
    return true;
  } catch {
    return false;
  }
}

export function collectLocalContent(storage, modules) {
  const output = [];
  for (const module of Array.isArray(modules) ? modules : []) {
    for (const record of readLocalContent(storage, module.id)) {
      output.push({
        ...record,
        module_key: module.id,
        module_name: module.name || module.id,
        record_type: record.type,
        updated_at: record.updatedAt,
        origin: "locale"
      });
    }
  }
  return output;
}

export function mergeContentRecords(cloudRows, localRows) {
  const merged = new Map();
  for (const row of Array.isArray(localRows) ? localRows : []) {
    const key = String(row.module_key || "") + ":" + String(row.id || "");
    if (key !== ":") merged.set(key, row);
  }
  for (const row of Array.isArray(cloudRows) ? cloudRows : []) {
    const key = String(row.module_key || "") + ":" + String(row.id || "");
    if (key !== ":") merged.set(key, { ...row, origin: "cloud" });
  }
  return [...merged.values()].sort((a, b) =>
    String(b.updated_at || b.updatedAt || "").localeCompare(String(a.updated_at || a.updatedAt || ""))
  );
}

export function createLocalContentRecord({ id, type, title, description, now = new Date().toISOString() }) {
  const safeTitle = String(title ?? "").trim();
  if (!safeTitle || safeTitle.length > 180) throw new Error("Titolo obbligatorio (massimo 180 caratteri).");
  const safeDescription = String(description ?? "");
  if (safeDescription.length > 5000) throw new Error("Descrizione troppo lunga (massimo 5.000 caratteri).");
  return {
    id: String(id || (globalThis.crypto?.randomUUID?.() ?? "cashup-" + Date.now())),
    type: String(type ?? "").slice(0, 100),
    title: safeTitle,
    description: safeDescription,
    status: "draft",
    createdAt: now,
    updatedAt: now
  };
}
