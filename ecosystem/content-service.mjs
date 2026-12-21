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
    // Imported local drafts retain their source ID, so cloud copies replace
    // their local counterpart in global search instead of appearing twice.
    const sourceId = row.source_local_id || row.id;
    const key = String(row.module_key || "") + ":" + String(sourceId || "");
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

/** Create a portable backup of local workspace drafts. */
export function createContentArchive(storage, modules, exportedAt = new Date().toISOString()) {
  const safeModules = (Array.isArray(modules) ? modules : []).map(m => ({
    id: String(m.id || ""), name: String(m.name || m.id || "")
  })).filter(m => m.id);
  return {
    format: "cashup-content-archive",
    version: 1,
    exportedAt,
    scope: "browser-local-workspaces",
    modules: safeModules.map(module => ({
      ...module,
      records: readLocalContent(storage, module.id).map(record => ({
        ...record, module_key: module.id, origin: "locale"
      }))
    }))
  };
}

/** Validate imported JSON strictly against the current module catalogue. */
export function validateContentArchive(input, modules) {
  const allowed = new Map((Array.isArray(modules) ? modules : []).map(m => [String(m.id), String(m.name || m.id)]));
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Archivio non valido.");
  if (input.format !== "cashup-content-archive" || input.version !== 1) throw new Error("Formato o versione archivio non supportati.");
  if (!Array.isArray(input.modules) || input.modules.length > 200) throw new Error("Elenco moduli non valido.");
  const seenModules = new Set(), normalized = [];
  let total = 0;
  for (const item of input.modules) {
    const key = String(item?.id || "");
    if (!allowed.has(key)) throw new Error("Archivio contiene un settore sconosciuto: " + key);
    if (seenModules.has(key)) throw new Error("Settore duplicato nell'archivio: " + key);
    seenModules.add(key);
    if (!Array.isArray(item.records) || item.records.length > 10000) throw new Error("Numero di elementi non valido per " + key + ".");
    const records = [], seenIds = new Set();
    for (const raw of item.records) {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Elemento non valido nel settore " + key + ".");
      const rawId = String(raw.id ?? ""), rawTitle = String(raw.title ?? "").trim(), rawDescription = String(raw.description ?? "");
      if (!rawId || rawId.length > 128 || !rawTitle || rawTitle.length > 180 || rawDescription.length > 5000) throw new Error("Elemento non valido nel settore " + key + ".");
      if (seenIds.has(rawId)) throw new Error("ID elemento duplicato nel settore " + key + ".");
      seenIds.add(rawId);
      const record = normalizeContentRecord(raw, key);
      if (!record) throw new Error("Elemento non valido nel settore " + key + ".");
      if (record.status !== "draft" && record.status !== "pending" && record.status !== "published" && record.status !== "paused" && record.status !== "archived") throw new Error("Stato elemento non valido.");
      record.module_key = key;
      record.origin = "locale";
      records.push(record);
      total++;
      if (total > 20000) throw new Error("Archivio troppo grande: massimo 20.000 elementi.");
    }
    normalized.push({ id: key, name: allowed.get(key), records });
  }
  return { format: input.format, version: 1, modules: normalized, totalRecords: total };
}

/** Preview a non-destructive merge: existing IDs always win. */
export function planContentArchiveRestore(storage, archive) {
  return archive.modules.map(module => {
    const current = readLocalContent(storage, module.id);
    const ids = new Set(current.map(r => r.id));
    const additions = module.records.filter(r => !ids.has(r.id));
    return { id: module.id, name: module.name, currentCount: current.length, incomingCount: module.records.length, additions, duplicateCount: module.records.length - additions.length };
  });
}

/** Apply merge; on write failure, attempt to restore every previous key. */
export function applyContentArchiveRestore(storage, plan) {
  if (!storage || !Array.isArray(plan)) return { ok: false, error: "Archivio locale non disponibile." };
  const snapshots = new Map();
  try {
    for (const item of plan) {
      const key = "cashup_workspace_" + item.id;
      snapshots.set(key, storage.getItem(key));
    }
    for (const item of plan) {
      const current = readLocalContent(storage, item.id);
      const merged = [...current, ...item.additions];
      if (!writeLocalContent(storage, item.id, merged)) throw new Error("Spazio locale insufficiente nel settore " + item.id + ".");
    }
    return { ok: true, added: plan.reduce((n, item) => n + item.additions.length, 0), duplicates: plan.reduce((n, item) => n + item.duplicateCount, 0) };
  } catch (error) {
    for (const [key, value] of snapshots) {
      try { if (value === null) storage.removeItem(key); else storage.setItem(key, value); } catch {}
    }
    return { ok: false, error: error.message || "Ripristino non riuscito." };
  }
}
