import { PROJECTS } from "../const/projectList";
import ProjectCard from "./ProjectCard";

const ProjectList = () => {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {PROJECTS.map((project) => (
        <ProjectCard
          key={project.title}
          image={project.image}
          title={project.title}
          subtitle={project.subtitle}
          description={project.description}
          tags={project.tags}
        />
      ))}
    </div>
  );
};

export default ProjectList;
