import { useEffect, useState } from "react";
import { getRecentFiles } from "../api/files";
import FileRow from "../components/FileRow";
import Section from "../components/Section";

export default function Recents() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    getRecentFiles().then(setFiles);
  }, []);

  return (
    <>
      <div className="page-header">
        <h1>Recents</h1>
      </div>

      <Section title="Recently Modified">
        {files.map((f: any) => (
          <FileRow key={f.path} file={f} />
        ))}
      </Section>
    </>
  );
}
