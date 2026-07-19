import Tag from "./Tag";

type Tag = {
  text: string;
  className: string; // ex: "bg-blue-500", "bg-red-600", etc.
};

type ProjectCardProps = {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  tags: Tag[];
};

const ProjectCard = ({
  image,
  title,
  subtitle,
  description,
  tags,
}: ProjectCardProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img src={image} alt={title} className="h-52 w-full object-cover" />

      <div className="flex flex-col gap-4 p-6">
        <div className="flex justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <p className="mt-1 text-sm font-medium text-gray-500">{subtitle}</p>
        </div>

        <p className="text-sm leading-relaxed text-gray-700">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag {...tag} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
