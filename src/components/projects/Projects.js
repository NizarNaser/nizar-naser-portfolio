import React, { useEffect, useState } from 'react'
import Title from '../layouts/Title'
import ProjectsCard from './ProjectsCard';
import { fetchProjects } from '../../api/projects';
import { useLanguage } from '../../context/LanguageContext';

const Projects = () => {
  const { lang, t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    fetchProjects()
      .then((data) => {
        if (!cancelled) {
          setProjects(data || []);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title={t("sectionEyebrow")}
          des={t("sectionTitle")}
        />
      </div>

      {status === "loading" && (
        <p className="text-center text-gray-400">{t("loading")}</p>
      )}
      {status === "error" && (
        <p className="text-center text-gray-400">{t("loadError")}</p>
      )}
      {status === "ready" && projects.length === 0 && (
        <p className="text-center text-gray-400">{t("noProjects")}</p>
      )}

      {status === "ready" && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
          {projects.map((project) => (
            <ProjectsCard
              key={project.id}
              title={project.title[lang]}
              des={project.des[lang]}
              src={project.image}
              link={project.link}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects
