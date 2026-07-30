import type { FC } from "react";
import { Link } from "react-router";

interface FooterNavPartProps {
  title: string;
  elements: {
    text: string;
    href?: string;
  }[];
}

const FooterNavPart: FC<FooterNavPartProps> = ({ title, elements }) => {
  return (
    <div className="flex w-[262px] flex-col items-start gap-3">
      <h6 className="font-['Archivo:Medium'] text-xl font-medium text-white">
        {title}
      </h6>

      <nav>
        <ul className="flex flex-col items-start gap-3">
          {elements.map(({ text, href }) => (
            <li key={text}>
              <Link
                to={href ?? "#"}
                className="text-base font-normal text-white hover:text-[#ff7547]"
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default FooterNavPart;
