export default function Section({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="section-title">{title}</div>
      <div className="section-divider" />
      {children}
    </>
  );
}
