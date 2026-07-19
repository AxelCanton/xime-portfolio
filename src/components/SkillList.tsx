type SkillListProps = {
  title: string;
  items: string[];
};

const SkillList = ({ title, items }: SkillListProps) => (
  <div>
    <h3 className="mb-4 text-lg font-semibold">{title}</h3>

    <ul className="space-y-2 list-disc list-inside text-neutral-700">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export default SkillList;
