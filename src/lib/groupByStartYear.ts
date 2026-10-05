type YearGroup<Item> = {
  year: string;
  items: Item[];
};

export function groupByStartYear<Item extends { start: string }>(
  items: Item[],
): YearGroup<Item>[] {
  return items.reduce<YearGroup<Item>[]>((groups, item) => {
    const year = item.start.slice(0, 4);
    const lastGroup = groups.at(-1);
    if (lastGroup?.year === year) {
      lastGroup.items.push(item);
    } else {
      groups.push({ year, items: [item] });
    }
    return groups;
  }, []);
}
