import type { FC, PropsWithChildren } from "react";

const icon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 0L15.3177 8.68225L24 12L15.3177 15.3177L12 24L8.68225 15.3177L0 12L8.68225 8.68225L12 0Z"
      fill="#FF7547"
    />
  </svg>
);

export const StylizedTitle: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex gap-4">
      {icon}
      {children}
      {icon}
    </div>
  );
};
