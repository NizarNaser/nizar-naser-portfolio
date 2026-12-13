import React, { useState } from 'react'
import { languages } from '../../context/translations';
import { useLanguage } from '../../context/LanguageContext';

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-sm font-normal text-gray-400 border border-gray-600 rounded-full px-4 py-2 hover:text-designColor hover:border-designColor duration-300"
      >
        {current.label}
      </button>
      {open && (
        <ul className="absolute top-12 right-0 bg-gray-900 rounded-lg shadow-shadowOne overflow-hidden w-32 z-50">
          {languages.map((l) => (
            <li key={l.code}>
              <button
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-black hover:text-designColor duration-300 ${
                  l.code === lang ? "text-designColor" : "text-gray-300"
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher
