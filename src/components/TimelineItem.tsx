type TimelineItemProps = {
  title: string;
  company: string;
  location: string;
  period: string;
};

const TimelineItem = ({
  title,
  company,
  location,
  period,
}: TimelineItemProps) => (
  <div className="flex justify-between gap-8 border-b border-neutral-200 py-5">
    <div>
      <h3 className="font-semibold">{title}</h3>

      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full border px-3 py-1">{company}</span>

        <span className="rounded-full border px-3 py-1">{location}</span>
      </div>
    </div>

    <span className="text-sm text-neutral-500 whitespace-nowrap">{period}</span>
  </div>
);

export default TimelineItem;
