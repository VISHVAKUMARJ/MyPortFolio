const Navbar = ({ dark, setDark }) => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 
    bg-gray-900 text-white shadow-md sticky top-0 z-50">

      <h1 className="text-xl font-bold">MyPortfolio</h1>

      <ul className="hidden md:flex gap-6 text-gray-300">
        <li><a href="#top" className="hover:text-white">Home</a></li>
        <li><a href="#about" className="hover:text-white">About</a></li>
        <li><a href="#projects" className="hover:text-white">Projects</a></li>
        <li><a href="#contact" className="hover:text-white">Contact</a></li>
      </ul>

      <button onClick={() => setDark(!dark)}>
        {dark ? "🌞" : "🌙"}
      </button>
    </nav>
  );
};

export default Navbar;