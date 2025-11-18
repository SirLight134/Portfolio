export default function Projects() {
  const projects = [
    {
      img: "/images/LMS.jpeg",
      title: "LMS Project",
      p: "A full-stack Learning Management System (LMS) built with React, Node.js, and MongoDB, enabling course creation, user enrollment, and content delivery.",
      TechStackUsed: ["React", "MongoDB", "Node.js"],
      code: "https://github.com/SirLight35/LMS-Project",
    },
    {
      img: "/images/LMS.jpeg",
      title: "Portfolio",
      p: "A modern, responsive developer portfolio built with React. Showcases projects, skills, and contact info—designed for performance, accessibility, and simplicity.",
      TechStackUsed: ["React", "Tailwind", "JS"],
    },
    {
      img: "/images/LMS.jpeg",
      title: "E-Commerce App",
      p: "A responsive online store with cart, checkout, and user auth.",
      TechStackUsed: ["React", "Express", "Node.js", "mongodb"],
    },
    {
      img: "/images/LMS.jpeg",
      title: "BackEnd Jwt Auth",
      p: "Node.js + Express authentication system using JWT (JSON Web Tokens)",
      TechStackUsed: ["Node.js", "JS", "Cmd"],
    },
  ];

  return (
    <section className="py-20 bg-blue-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col"
            >
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full md:w-32 h-32 object-cover rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-700 break-words">
                    {project.p}
                  </p>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.TechStackUsed.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-lg font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 text-sm font-bold rounded-lg bg-blue-500 text-white">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={project.code}
                    >
                      Code
                    </a>
                  </button>
                  <button className="flex-1 py-2 text-sm font-bold rounded-lg bg-blue-500 text-white">
                    <a href="">Demo</a>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
