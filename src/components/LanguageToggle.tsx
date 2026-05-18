import { Language } from '../translations';

interface LanguageToggleProps {
  current: Language;
  onChange: (lang: Language) => void;
}

export default function LanguageToggle({ current, onChange }: LanguageToggleProps) {
  const languages: Language[] = ['RU', 'KY', 'EN'];

  return (
    <div className="flex gap-4">
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => onChange(lang)}
          className={`text-xs font-semibold tracking-widest transition-colors duration-300 ${
            current === lang ? 'text-khaki border-b-2 border-khaki' : 'text-brown/50 hover:text-brown'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
