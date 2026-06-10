import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchClick = () => {
    navigate('/courses');
  };

  return (
    <nav className="bg-secondary border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-bold tracking-tight">
              SupremeTech
            </Link>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <button
              type="button"
              onClick={handleSearchClick}
              className="inline-flex items-center justify-center rounded-full bg-slate-800 border border-slate-600 p-2 text-slate-100 hover:bg-slate-700"
              aria-label="Search Courses"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-slate-800 border border-slate-600 p-2 text-slate-100 hover:bg-slate-700"
              aria-label="Notifications"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 17H9M18 8C18 6.34315 17.3284 4.8043 16.1716 3.64645C15.0137 2.489 13.4749 1.81739 11.8284 1.81739C10.182 1.81739 8.64323 2.489 7.48529 3.64645C6.32843 4.8043 5.65685 6.34315 5.65685 8V12C5.65685 13.0457 5.19257 14.0391 4.36037 14.8703L4 15.2307V16H20V15.2307L19.6396 14.8703C18.8074 14.0391 18.3431 13.0457 18.3431 12V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21C13.5544 21.3031 13.2922 21.5547 12.9706 21.7249C12.649 21.8952 12.2803 21.9779 11.906 21.9668C11.5317 21.9556 11.1689 21.8505 10.8534 21.6616C10.5378 21.4728 10.277 21.2064 10.093 20.8929C9.90914 20.5793 9.80781 20.2296 9.79799 19.8738" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-slate-800 border border-slate-600 p-2 text-slate-100 hover:bg-slate-700"
              aria-label="Profile"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              type="button"
              className="inline-flex sm:hidden items-center justify-center rounded-lg bg-slate-800 border border-slate-600 p-2 text-slate-100 hover:bg-slate-700"
              onClick={() => setOpen(!open)}
              aria-label="Open menu"
            >
              <span className="sr-only">Open menu</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className={`${open ? 'block' : 'hidden'} sm:hidden mt-2 rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-lg`}>
          <div className="space-y-2">
            <Link to="/" className="block rounded-lg px-4 py-3 text-slate-100 hover:bg-slate-800">
              Home
            </Link>
            <Link to="/courses" className="block rounded-lg px-4 py-3 text-slate-100 hover:bg-slate-800">
              Courses
            </Link>
            <Link to="/apply" className="block rounded-lg px-4 py-3 text-slate-100 hover:bg-slate-800">
              Apply
            </Link>
            <Link to="/login" className="block rounded-lg px-4 py-3 text-slate-100 hover:bg-slate-800">
              Login
            </Link>
            <Link to="/register" className="block rounded-lg px-4 py-3 text-slate-100 hover:bg-slate-800">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar