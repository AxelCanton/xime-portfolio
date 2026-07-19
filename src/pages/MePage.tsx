import Bio from "@components/Bio";
import Section from "@components/Section";
import SkillList from "@components/SkillList";
import Timeline from "@components/TimeLine";
import { __ } from "@lib/translator";
import { about } from "../const/aboutData";

const MePage = () => {
  return (
    <>
      <>
        <Section title="Bio">
          <Bio paragraphs={about.bio} />
        </Section>

        <Section title="Compétences">
          <div className="grid md:grid-cols-2 gap-16">
            <SkillList title="Compétences" items={about.skills} />
            <SkillList title="Outils de design" items={about.tools} />
          </div>
        </Section>

        <Section title="Expérience">
          <Timeline items={about.experiences} />
        </Section>

        <Section title="Éducation">
          <Timeline items={about.education} />
        </Section>
      </>
    </>
  );
};

export default MePage;
