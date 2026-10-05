import { journey } from "@/data/journey";
import { groupByStartYear } from "@/lib/groupByStartYear";
import { TimelineItem } from "./TimelineItem";

export function Timeline() {
  const yearGroups = groupByStartYear(journey);

  return (
    <section className="space-y-14 pt-12">
      {yearGroups.map((group) => (
        <div
          key={group.year}
          className="grid gap-6 md:grid-cols-[8rem_1fr] md:gap-10"
        >
          <h2 className="font-display text-4xl font-semibold tracking-tight text-muted md:sticky md:top-28 md:self-start">
            {group.year}
          </h2>
          <ol className="space-y-12 border-l border-ink">
            {group.items.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
