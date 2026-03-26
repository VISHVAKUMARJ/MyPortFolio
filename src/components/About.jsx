const About = () => {
  return (
    <div id="about" className="w-full px-6 py-20 text-center 
    bg-gray-900 text-gray-300">

      <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>

      <p className="max-w-2xl mx-auto leading-relaxed">
        I am a Java Backend Developer with experience in building scalable 
        applications using Spring Boot. I enjoy solving real-world problems.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {["Java", "Spring Boot", "React", "SQL"].map((skill, i) => (
          <span key={i} className="px-4 py-2 bg-gray-800 rounded-lg">
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
};

export default About;