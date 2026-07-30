import { useLanguage } from "@lib/useLanguage";
import { PROJECTS } from "../const/projectList";
import ProjectCard from "./ProjectCard";

const ProjectList = () => {
  const { language, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
      {PROJECTS[language].map((project) => (
        <ProjectCard
          key={project.title}
          image={project.image}
          title={project.title}
          year={project.year}
          description={project.description}
          tags={project.tags}
          href={project.href}
          comingSoon={project.comingSoon}
          comingSoonLabel={t.projects.comingSoon}
        />
      ))}
    </div>
  );
};

export default ProjectList;
