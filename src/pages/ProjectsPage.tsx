import ProjectList from "@components/ProjectList";
import { useLanguage } from "@lib/useLanguage";

const ProjectsPage = () => {
  const { t } = useLanguage();

  return (
    <div className="flex w-full flex-col items-start gap-12 bg-[#fffcf3] px-16 py-32">
      <h1 className="text-[48px] font-bold text-[#2c2c2c]">
        {t.projects.titleBefore}{" "}
        <span className="text-[#ff7547]">{t.projects.titleAfter}</span>
      </h1>

      <ProjectList />
    </div>
  );
};

export default ProjectsPage;
