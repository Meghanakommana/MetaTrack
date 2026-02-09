export default function FileRow({ file }: { file: any }) {
  return (
    <div className="file-row">
      <span className="file-icon">📄</span>
      <span className="file-name">{file.name}</span>
    </div>
  );
}
