import { Link } from 'react-router-dom'; // Import Link

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
        {/* Logo links to Home */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          <span className="text-blue-400">Job</span>Tracker
        </Link>

        {/* Link to Add Job Page */}
        <div className="space-x-6 font-medium">
          <Link to="/" className="hover:text-blue-400 transition">Dashboard</Link>
          <Link to="/add-job" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500 transition">
            + Add Job
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;