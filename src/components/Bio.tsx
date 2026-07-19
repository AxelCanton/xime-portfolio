type BioProps = {
  paragraphs: string[];
};

const Bio = ({ paragraphs }: BioProps) => (
  <div>
    {paragraphs.map((p) => (
      <p key={p}>{p}</p>
    ))}
  </div>
);

export default Bio;
