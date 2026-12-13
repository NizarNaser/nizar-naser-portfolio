import React from 'react'
import { useLanguage } from '../../context/LanguageContext';

const FooterBottom = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full py-10">
      <p className="text-center text-gray-500 text-base">
        {t("footer")}
      </p>
    </div>
  );
}

export default FooterBottom
