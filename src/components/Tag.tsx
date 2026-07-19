import type { FC } from "react";

interface TagProps {
  text: string;
  className: string;
}

const Tag: FC<TagProps> = (tag) => {
  return (
    <span
      key={tag.text}
      className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${tag.className}`}
    >
      {tag.text}
    </span>
  );
};

export default Tag;
