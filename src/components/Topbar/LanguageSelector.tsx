import { useLanguage } from "@lib/useLanguage";
import type { Language } from "@lib/translations";

const LANGUAGES: Language[] = ["fr", "en"];

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center justify-center gap-0 overflow-clip rounded-[50px] border border-white bg-transparent p-1">
      {LANGUAGES.map((lang) => {
        const isSelected = lang === language;

        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            className={`flex h-7 w-[46px] flex-col items-center justify-center rounded-[28px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              isSelected
                ? "bg-[#2c2c2c] text-white"
                : "text-[#757575] hover:text-[#2c2c2c]"
            }`}
          >
            {lang.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSelector;
