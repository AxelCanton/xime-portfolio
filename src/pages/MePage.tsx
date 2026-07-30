import Bio from "@components/Bio";
import Section from "@components/Section";
import SkillList from "@components/SkillList";
import Timeline from "@components/Timeline";
import { useLanguage } from "@lib/useLanguage";
import { about } from "../const/aboutData";

const MePage = () => {
  const { language } = useLanguage();
  const data = about[language];

  return (
    <>
      <Section title="Bio">
        <Bio paragraphs={data.bio} />
      </Section>

      <Section title="Compétences">
        <div className="grid md:grid-cols-2 gap-16">
          <SkillList title="Compétences" items={data.skills} />
          <SkillList title="Outils de design" items={data.tools} />
        </div>
      </Section>

      <Section title="Expérience">
        <Timeline items={data.experiences} />
      </Section>

      <Section title="Éducation">
        <Timeline items={data.education} />
      </Section>
    </>
  );
};

export default MePage;
