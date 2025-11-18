import React from "react";
import {
  FaKeyboard,
  FaGitAlt,
  FaCode,
  FaServer,
  FaDatabase,
  FaCloud,
  FaTools,
  FaProjectDiagram,
  FaUserFriends,
  FaLightbulb,
  FaRedo,
  FaSync,
  FaComments,
} from "react-icons/fa";
import {
  DiJsBadge,
  DiReact,
  DiAngularSimple,
  DiNodejs,
  DiMongodb,
  DiMysql,
  DiCss3,
  DiHtml5,
  DiBootstrap,
  DiJava,
  DiPython,
} from "react-icons/di";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiNextdotjs,
  SiDocker,
  SiJenkins,
  SiAnsible,
  SiTerraform,
  SiKubernetes,
  SiPrometheus,
  SiSolid,
} from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "General Skills",
      icon: <FaKeyboard className="text-2xl" />,
      skills: [
        { name: "Touch Typing", icon: <FaKeyboard /> },
        { name: "Git", icon: <FaGitAlt /> },
      ],
    },
    {
      title: "Software Engineering",
      icon: <FaProjectDiagram className="text-2xl" />,
      skills: [
        { name: "SOLID Principles", icon: <SiSolid /> },
        { name: "MVC", icon: <FaProjectDiagram /> },
        { name: "RESTful API", icon: <FaServer /> },
        { name: "Agile", icon: <FaRedo /> },
        { name: "Waterfall", icon: <FaProjectDiagram /> },
      ],
    },
    {
      title: "Front-End",
      icon: <DiJsBadge className="text-2xl text-red-500" />,
      skills: [
        { name: "HTML", icon: <DiHtml5 className="text-blue-500" /> },
        { name: "CSS", icon: <DiCss3 className="text-red-500" /> },
        { name: "HTML5", icon: <DiHtml5 /> },
        { name: "CSS3", icon: <DiCss3 /> },
        { name: "Bootstrap", icon: <DiBootstrap /> },
        { name: "JavaScript", icon: <DiJsBadge /> },
        { name: "React", icon: <DiReact /> },
        { name: "Angular", icon: <DiAngularSimple /> },
        { name: "Next.js", icon: <SiNextdotjs /> },
        { name: "DOM Manipulation", icon: <FaCode /> },
      ],
    },
    {
      title: "Back-End",
      icon: <FaServer className="text-2xl" />,
      skills: [
        { name: "Node.js", icon: <DiNodejs /> },
        { name: "Express.js", icon: <SiExpress /> },
      ],
    },
    {
      title: "Programming Languages",
      icon: <FaCode className="text-2xl" />,
      skills: [
        { name: "C", icon: <SiC /> },
        { name: "C++", icon: <SiCplusplus /> },
        { name: "Python", icon: <DiPython /> },
        { name: "JavaScript", icon: <DiJsBadge /> },
        { name: "Java", icon: <DiJava /> },
      ],
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-2xl" />,
      skills: [
        { name: "MySQL", icon: <DiMysql /> },
        { name: "MongoDB", icon: <DiMongodb /> },
        { name: "Querying", icon: <FaDatabase /> },
        { name: "Migrations", icon: <FaSync className="rotate-90" /> },
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: <FaCloud className="text-2xl" />,
      skills: [
        { name: "AWS", icon: <FaCloud /> },
        { name: "DevOps", icon: <FaTools /> },
        { name: "Docker", icon: <SiDocker /> },
        { name: "Jenkins", icon: <SiJenkins /> },
        { name: "Ansible", icon: <SiAnsible /> },
        { name: "Terraform", icon: <SiTerraform /> },
        { name: "Kubernetes", icon: <SiKubernetes /> },
        { name: "Prometheus", icon: <SiPrometheus /> },
      ],
    },
    {
      title: "Data Structures & Algorithms",
      icon: <FaLightbulb className="text-2xl" />,
      skills: [
        { name: "OOP", icon: <FaCode /> },
        { name: "Algorithms", icon: <FaLightbulb /> },
      ],
    },
    {
      title: "Soft Skills",
      icon: <FaUserFriends className="text-2xl" />,
      skills: [
        { name: "Team Player", icon: <FaUserFriends /> },
        { name: "Communication", icon: <FaComments /> },
        { name: "Adaptability", icon: <FaSync /> },
        { name: "Flexibility", icon: <FaRedo /> },
      ],
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">
          Technical & Professional Skills
        </h2>

        <div className="space-y-4">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="text-blue-600">{category.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center p-3 rounded-lg border border-gray-200 hover:bg-blue-50 transition-colors"
                  >
                    <div className="text-2xl text-gray-1000 mb-2 ">
                      {skill.icon}
                    </div>
                    <span className="text-sm text-center text-gray-700">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
