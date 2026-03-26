import profileImg from "../assets/vishva.jpeg";
const Profile = () => {
  return (
    <div
      id="top"
      className="w-full min-h-screen flex flex-col md:flex-row 
      items-center justify-center gap-12 px-8 
      bg-gray-950 text-gray-200"
    >

      {/* Image */}
      <img
        src={profileImg}
        alt="profile"
        className="w-72 h-80 object-cover rounded-xl shadow-xl border border-gray-700"
      />

      {/* Content */}
      <div className="max-w-xl space-y-4 text-center md:text-left">

        <h3 className="text-lg text-gray-400">
          Hi! I'm Vishvakumar J 👨‍💻
        </h3>

        <h1 className="text-5xl font-bold text-white leading-tight">
          Full Stack Developer
        </h1>

        <p className="text-lg text-gray-400 leading-relaxed">
          I build modern web applications using React and backend technologies.
        </p>

        <div className="flex gap-4 mt-6 justify-center md:justify-start">

          <a href="#contact">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg 
            hover:bg-blue-700 transition shadow-md">
              Contact Me
            </button>
          </a>

          <a href="/Vishvakuamar_J_Resume.pdf" download> 
            <button className="px-6 py-3 border border-gray-600 text-gray-200 rounded-lg 
            hover:bg-gray-800 transition">
              Resume
            </button>
          </a>

        </div>
      </div>
    </div>
  );
};

export default Profile;