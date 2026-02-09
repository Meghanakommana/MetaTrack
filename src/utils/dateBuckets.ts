export function splitByDate(files: any[]) {
  const today: any[] = [];
  const thisWeek: any[] = [];
  const older: any[] = [];

  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfToday.getDate() - startOfToday.getDay());

  for (const file of files) {
    const modified = new Date(file.modified_at);

    if (modified >= startOfToday) {
      today.push(file);
    } else if (modified >= startOfWeek) {
      thisWeek.push(file);
    } else {
      older.push(file);
    }
  }

  return { today, thisWeek, older };
}
