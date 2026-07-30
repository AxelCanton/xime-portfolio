import { useMemo, useState } from "react";
import type { FC, PropsWithChildren } from "react";
import { translations, type Language } from "./translations";
import { LanguageContext } from "./languageContextInstance";

export const LanguageProvider: FC<PropsWithChildren> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("fr");

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
