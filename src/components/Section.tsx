import { StylizedTitle } from "./StylizedTitle";

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

const Section = ({ title, children }: SectionProps) => (
  <section className="grid grid-cols-12 gap-10 py-10 border-b border-neutral-200">
    <aside className="col-span-3">
      <StylizedTitle>{title}</StylizedTitle>
    </aside>

    <div className="col-span-9">{children}</div>
  </section>
);

export default Section;
