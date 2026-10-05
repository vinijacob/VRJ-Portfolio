function formatMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${month}/${year}`;
}

export function formatPeriod(
  start: string,
  end: string | undefined,
  presentLabel: string,
): string {
  if (!end) return `${formatMonth(start)} – ${presentLabel}`;
  if (end === start) return formatMonth(start);
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}
