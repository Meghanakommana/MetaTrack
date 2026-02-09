import { FileRow } from "./FileRow"

const MOCK_FILES = [
  "app.py",
  "watcher.py",
  "vectorstore.py",
  "extractor.py",
  "README.md",
  "JEE_main_score.pdf",
]

export function FileList() {
  return (
    <div style={{ marginTop: 20 }}>
      {MOCK_FILES.map(file => (
        <FileRow key={file} name={file} />
      ))}
    </div>
  )
}
