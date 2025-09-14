// src/lib/api.js
const BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "/api";

async function http<T>(path, init?)<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

// ---- Existing dataset search/detail endpoints ----
export const api = {
  listDatasets: (
    query,
    filters<string, string[]>,
    page = 1,
    pageSize = 12
  ) => {
    const p = new URLSearchParams();
    if (query) p.set("q", query);
    p.set("page", String(page));
    p.set("pageSize", String(pageSize));
    Object.entries(filters).forEach(([k, vals]) =>
      vals.forEach((v) => p.append(k, v))
    );
    return http<{ items; total }>(`/datasets?${p.toString()}`);
  },
  getDataset: (slugOrId | number) => http(`/datasets/${slugOrId}`),
  getFacets: () => http(`/facets`),
};

// ---- Data page (views + preview + CSV) ----
export ;
export [];
  rows<string, any>[];
};

export const dataApi = {
  listViews: () => http<{ views }>(`/data/views`),
  preview: (viewKey, top = 100) =>
    http<DataPreview>(
      `/data/preview?view=${encodeURIComponent(viewKey)}&top=${top}`
    ),
  downloadCsvUrl: (viewKey, top = 1000) =>
    `${BASE}/data/downloadCsv?view=${encodeURIComponent(viewKey)}&top=${top}`,
};
