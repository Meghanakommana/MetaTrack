import { useState } from "react";
import { searchFiles } from "../api/files";
import FileRow from "../components/FileRow";

export default function Search() {
  const [q, setQ] = useState("");
  const [files, setFiles] = useState([]);

  async function runSearch() {
    const r = await searchFiles(q);
    setFiles(r.files || []);
  }

  return (
    <>
      <div className="page-header">
        <h1>Search</h1>
      </div>

      <input
        className="search-input"
        placeholder="Search files..."
        value={q}
        onChange={e => setQ(e.target.value)}
        onKeyDown={e => e.key === "Enter" && runSearch()}
      />

      {files.map((f: any) => (
        <FileRow key={f.path} file={f} />
      ))}
    </>
  );
}
