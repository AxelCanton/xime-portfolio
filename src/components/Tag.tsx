import type { FC } from "react";

export type TagColor = "yellow" | "green" | "blue" | "pink" | "red";

interface TagProps {
  text: string;
  color: TagColor;
}

const colorClasses: Record<TagColor, string> = {
  yellow: "bg-[#fff1c2] text-[#997000]",
  green: "bg-[#cff7d3] text-[#215d27]",
  blue: "bg-[#dff2ff] text-[#1d5b86]",
  pink: "bg-[#fae1fa] text-[#902790]",
  red: "bg-[#fdd3d0] text-[#99312a]",
};

const Tag: FC<TagProps> = ({ text, color }) => {
  return (
    <span
      className={`flex h-32 w-_ç items-center justify-center gap-2 rounded- p-2 text-base leading-none font-normal whitespace-nowrap ${colorClasses[color]}`}
    >
      {text}
    </span>
  );
};

export default Tag;
