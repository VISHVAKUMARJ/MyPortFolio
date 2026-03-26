const Projects = () => {
  const projects = [
    {
      title: "Bus Booking System",
      desc: "Built using Java and Spring Boot with booking logic.",
      github: "https://github.com/VISHVAKUMARJ",
    },
    {
      title: "To-Do App",
      desc: "Full stack app using React and backend APIs.",
      github: "https://github.com/VISHVAKUMARJ",
    },
    {
      title: "Stock Prediction",
      desc: "ML-based prediction using Python and Flask.",
      github: "https://github.com/VISHVAKUMARJ",
    },
  ];

  return (
    <div
      id="projects"
      className="w-full px-6 py-16 text-center 
      bg-white dark:bg-gray-900 text-black dark:text-white"
    >
      <h2 className="text-3xl font-bold mb-10">My Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border p-6 rounded-xl shadow 
            hover:shadow-xl hover:scale-105 
            transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {project.desc}
            </p>

            <div className="flex justify-center gap-4">
              <a
                href={project.github}
                target="_blank"
                className="text-blue-500 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;