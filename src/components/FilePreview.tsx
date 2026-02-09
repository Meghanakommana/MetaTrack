export default function FilePreview({ file }: { file: any }) {
  if (!file) {
    return <div className="muted">Select a file</div>;
  }

  return (
    <div>
      <h3>{file.name}</h3>
      <p>{file.path}</p>
      <p>Modified: {file.modified_at}</p>
    </div>
  );
}
