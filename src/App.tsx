import { useEffect, useState } from "react"
import "./index.css"
import Home from "./pages/Home"

const SERVER = "http://127.0.0.1:5000"

type FileItem = {
  path: string
  name: string
  modified_at: string
}

type Page = "home" | "recents" | "search" | "settings"

/* ---------------------------------- */
/* Helpers                            */
/* ---------------------------------- */
function groupFilesByDate(files: FileItem[]) {
  const today = new Date()
  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(today.getDate() - 7)

  const sections: Record<string, FileItem[]> = {
    Today: [],
    "This Week": [],
    Older: [],
  }

  files.forEach((f) => {
    const modified = new Date(f.modified_at)

    if (modified.toDateString() === today.toDateString()) {
      sections.Today.push(f)
    } else if (modified > oneWeekAgo) {
      sections["This Week"].push(f)
    } else {
      sections.Older.push(f)
    }
  })

  return sections
}

function getIcon(name: string) {
  if (name.endsWith(".pdf")) return "📄"
  if (name.endsWith(".py")) return "🐍"
  if (name.endsWith(".md")) return "📝"
  if (name.endsWith(".txt")) return "📃"
  return "📁"
}

/* ---------------------------------- */
/* File Row                           */
/* ---------------------------------- */
function FileRow({ file }: { file: FileItem }) {
  return (
    <div
      className="file-row"
      onClick={() => window.open(file.path)}
    >
      <span className="file-icon">{getIcon(file.name)}</span>
      <span className="file-name">{file.name}</span>
    </div>
  )
}

/* ---------------------------------- */
/* App                                */
/* ---------------------------------- */
export default function App() {
  const [page, setPage] = useState<Page>("home")
  const [files, setFiles] = useState<FileItem[]>([])

  /* ---------------- Fetch files ---------------- */
  useEffect(() => {
    let url = ""

    if (page === "home") url = `${SERVER}/get_all_files`
    if (page === "recents") url = `${SERVER}/get_recent_files`

    if (!url) {
      setFiles([])
      return
    }

    fetch(url)
      .then((r) => r.json())
      .then(setFiles)
      .catch(() => setFiles([]))
  }, [page])

  const sections = groupFilesByDate(files)

  /* ---------------- Render ---------------- */
  return (
    <div className="app-layout">
      {/* ---------- Sidebar ---------- */}
      <aside className="sidebar">
        <h2 className="logo">MetaTrack</h2>

        <button
          className={page === "home" ? "nav active" : "nav"}
          onClick={() => setPage("home")}
        >
          🏠 Home
        </button>

        <button
          className={page === "recents" ? "nav active" : "nav"}
          onClick={() => setPage("recents")}
        >
          🕒 Recents
        </button>

        <button
          className={page === "search" ? "nav active" : "nav"}
          onClick={() => setPage("search")}
        >
          🔍 Search
        </button>

        <button
          className={page === "settings" ? "nav active" : "nav"}
          onClick={() => setPage("settings")}
        >
          ⚙️ Settings
        </button>
      </aside>

      {/* ---------- Main Content ---------- */}
      <main className="main-content">
        {/* Sticky Header */}
        <div className="page-header">
          <h1>
            {page === "home" && "🏠 Home"}
            {page === "recents" && "🕒 Recents"}
            {page === "search" && "🔍 Search"}
            {page === "settings" && "⚙️ Settings"}
          </h1>

          <div className="section-divider" />
        </div>

        {/* ---------- Page Content ---------- */}
        {page === "search" && (
          <input
            className="search-input"
            placeholder="Search files…"
          />
        )}

        {page === "settings" && (
          <p style={{ opacity: 0.7 }}>
            Folder settings will live here.
          </p>
        )}

        {(page === "home" || page === "recents") &&
          Object.entries(sections).map(([title, items]) =>
            items.length > 0 ? (
              <div key={title}>
                <h3 className="section-title">{title}</h3>
                {items.map((f) => (
                  <FileRow key={f.path} file={f} />
                ))}
              </div>
            ) : null
          )}
      </main>
    </div>
  )
}
