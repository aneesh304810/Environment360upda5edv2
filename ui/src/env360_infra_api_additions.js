// Merge into api.js — Environment 360 infrastructure (DB-backed, no sheets in UI)
// Follows the house pattern: resolve to {error} on failure so <Load/> handles it.
const _j = (r) => r.ok ? r.json() : r.text().then((x) => Promise.reject(x));
export const envInfraApi = {
  envInfra: () => fetch("/env-infra").then(_j).catch((e) => ({ error: String(e) })),
  envInfraTopology: (env) => fetch(`/env-infra/topology?env=${encodeURIComponent(env)}`)
    .then(_j).catch((e) => ({ error: String(e) })),
  envProbesLive: (env) => fetch(`/env-infra/probes/live?env=${encodeURIComponent(env)}`)
    .then(_j).catch((e) => ({ error: String(e) })),
  envInfraTbd: () => fetch("/env-infra/tbd").then(_j).catch((e) => ({ error: String(e) })),
  envInfraSaveRow: (row) => fetch("/env-infra/row", { method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(row) }).then(_j),
  envInfraDeleteRow: (r) => fetch(`/env-infra/row?env=${r.env}&layer=` +
    `${encodeURIComponent(r.layer)}&system_name=${encodeURIComponent(r.system_name)}`,
    { method: "DELETE" }).then(_j),
  envInfraImport: (file) => { const fd = new FormData(); fd.append("file", file);
    return fetch("/env-infra/import", { method: "POST", body: fd }).then(_j); },
  envInfraExportUrl: () => "/env-infra/export",
};
// in api.js:  export const api = { ...existing, ...envInfraApi };
