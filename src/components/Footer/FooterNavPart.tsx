import { __ } from "@lib/translator";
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
    <div className="flex flex-col">
      <h6>{title}</h6>

      <nav>
        <ul className="flex flex-col">
          {elements.map(({ text, href }) => {
            return (
              <li>
                <Link
                  to={{
                    pathname: href,
                  }}
                >
                  {text}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default FooterNavPart;
