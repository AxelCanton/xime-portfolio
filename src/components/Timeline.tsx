import TimelineItem from "./TimeLineItem";

type TimelineProps<T> = {
  items: T[];
};

const Timeline = <
  T extends {
    title: string;
    company?: string;
    school?: string;
    location: string;
    period: string;
  },
>({
  items,
}: TimelineProps<T>) => (
  <>
    {items.map((item) => (
      <TimelineItem
        key={item.title}
        title={item.title}
        company={item.company ?? item.school!}
        location={item.location}
        period={item.period}
      />
    ))}
  </>
);

export default Timeline;
