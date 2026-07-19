import type { FC, PropsWithChildren, ReactNode } from "react";

interface ProjectSectionProps {
  title: string;
  subtitle: string;
  description: ReactNode;
}

const ProjectSection: FC<PropsWithChildren<ProjectSectionProps>> = ({
  description,
  subtitle,
  title,
  children,
}) => {
  return (
    <section>
      <div className="flex gap-50">
        <div className="flex flex-col">
          <h5>{title}</h5>
          <h6>{subtitle}</h6>
        </div>
        <div className="flex flex-col-reverse content-start">{description}</div>
      </div>
      <div>{children}</div>
    </section>
  );
};

export default ProjectSection;
