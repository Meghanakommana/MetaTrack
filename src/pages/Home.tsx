import { useEffect, useState } from "react";
import { getAllFiles } from "../api/files";
import FileRow from "../components/FileRow";
import Section from "../components/Section";

export default function Home() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    getAllFiles().then(setFiles);
  }, []);

  return (
    <>
      <div className="page-header">
        <h1>Home</h1>
      </div>

      <Section title="All Files">
        {files.map((f: any) => (
          <FileRow key={f.path} file={f} />
        ))}
      </Section>
    </>
  );
}
