import Tag, { type TagColor } from "./Tag";

type ProjectTag = {
  text: string;
  color: TagColor;
};

type ProjectCardProps = {
  image?: string;
  title: string;
  year: string;
  description: string;
  tags: ProjectTag[];
  href?: string;
  comingSoon?: boolean;
  comingSoonLabel?: string;
};

const ProjectCard = ({
  image,
  title,
  year,
  description,
  tags,
  href,
  comingSoon,
  comingSoonLabel,
}: ProjectCardProps) => {
  const Wrapper = href ? "a" : "div";

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className="flex min-w-[300px] flex-col items-start overflow-clip rounded-[35px] border border-[#d9d9d9] bg-white shadow-[0px_4px_4px_-1px_rgba(12,12,13,0.1),0px_4px_4px_-1px_rgba(12,12,13,0.05)]"
    >
      <div className="relative min-h-px w-full flex-1">
        {image && (
          <img
            src={image}
            alt={title}
            className="absolute inset-0 size-full object-cover"
          />
        )}
        {comingSoon && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/15">
            <p className="text-center text-[36px] font-bold tracking-[-0.54px] text-[#f3f3f3] drop-shadow-[0px_16px_32px_rgba(12,12,13,0.4)]">
              {comingSoonLabel}
            </p>
          </div>
        )}
      </div>

      <div
        className={`flex w-full flex-col items-start gap-4 p-8 ${comingSoon ? "opacity-75" : ""}`}
      >
        <p className="h-[66px] w-full text-left text-base leading-[1.4] text-[#757575]">
          {description}
        </p>

        <div className="flex items-center gap-2">
          {tags.map((tag) => (
            <Tag key={tag.text} text={tag.text} color={tag.color} />
          ))}
        </div>

        <div className="flex w-full items-center justify-between">
          <p className="text-left text-[26px] font-bold tracking-[-0.39px] text-[#303030]">
            {title}
          </p>
          <p className="text-left text-xl text-[#757575]">{year}</p>
        </div>
      </div>
    </Wrapper>
  );
};

export default ProjectCard;
