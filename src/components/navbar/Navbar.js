import React, { useState } from 'react'
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { profilePhoto } from "../../assets/index"
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)
  const { t } = useLanguage();

  return (
    <div className="w-full h-24 sticky top-0 z-50 bg-bodyColor mx-auto flex justify-between items-center font-titleFont border-b-[1px] border-b-gray-600">
      <div className="flex items-center gap-4">
        <img
          className="w-12 h-12 rounded-full object-cover"
          src={profilePhoto}
          alt="profile"
        />
        <span className="text-lg font-medium text-gray-200">نزار ناصر</span>
      </div>
      <div className="flex items-center gap-4">
        <ul className="hidden mdl:inline-flex items-center gap-6 lg:gap-10">
          <li className="text-base font-normal text-gray-400 tracking-wide cursor-pointer hover:text-designColor duration-300">
            <Link
              activeClass="active"
              to="projects"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
            >
              {t("navProjects")}
            </Link>
          </li>
        </ul>
        <div className="hidden mdl:block">
          <LanguageSwitcher />
        </div>
        <span
          onClick={() => setShowMenu(!showMenu)}
          className="text-xl mdl:hidden bg-black w-10 h-10 inline-flex items-center justify-center rounded-full text-designColor cursor-pointer"
        >
          <FiMenu />
        </span>
        {showMenu && (
          <div className="w-[80%] h-screen overflow-scroll absolute top-0 left-0 bg-gray-900 p-4 scrollbar-hide">
            <div className="flex flex-col gap-8 py-2 relative">
              <div className="flex items-center gap-4">
                <img
                  className="w-16 h-16 rounded-full object-cover"
                  src={profilePhoto}
                  alt="profile"
                />
                <span className="text-lg font-medium text-gray-200">نزار ناصر</span>
              </div>
              <ul className="flex flex-col gap-4">
                <li className="text-base font-normal text-gray-400 tracking-wide cursor-pointer hover:text-designColor duration-300">
                  <Link
                    onClick={() => setShowMenu(false)}
                    activeClass="active"
                    to="projects"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    {t("navProjects")}
                  </Link>
                </li>
              </ul>
              <LanguageSwitcher />
              <span
                onClick={() => setShowMenu(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-designColor duration-300 text-2xl cursor-pointer"
              >
                <MdClose />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar
