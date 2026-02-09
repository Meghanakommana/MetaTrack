const BASE = "http://127.0.0.1:5000";

export async function getAllFiles() {
  const r = await fetch(`${BASE}/get_all_files`);
  return r.json();
}

export async function getRecentFiles() {
  const r = await fetch(`${BASE}/get_recent_files`);
  return r.json();
}

export async function searchFiles(q: string) {
  const r = await fetch(`${BASE}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: q })
  });
  return r.json();
}
