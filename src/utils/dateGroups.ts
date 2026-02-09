export function groupByDate(files: any[]) {
  const now = new Date();

  const today: any[] = [];
  const week: any[] = [];
  const older: any[] = [];

  for (const f of files) {
    const d = new Date(f.modified_at);
    const diffDays = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays < 1) today.push(f);
    else if (diffDays < 7) week.push(f);
    else older.push(f);
  }

  return { today, week, older };
}
