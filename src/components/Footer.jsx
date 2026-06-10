import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-secondary mt-16 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h1 className="text-2xl font-bold text-white mb-4">
              Supremetech Solution
            </h1>

            <p className="text-gray-300 leading-7">
              Professional online tutor platform helping students learn
              web development, cybersecurity, UI/UX, backend engineering,
              and digital technology skills.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Quick Links
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li><a href="/">Home</a></li>
              <li><a href="/courses">Courses</a></li>
              <li><a href="/apply">Apply</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Follow Us
            </h2>

            <div className="flex gap-4 text-2xl">
              <FaFacebook className="cursor-pointer hover:text-accent" />
              <FaInstagram className="cursor-pointer hover:text-accent" />
              <FaLinkedin className="cursor-pointer hover:text-accent" />
              <FaYoutube className="cursor-pointer hover:text-accent" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 Supremetech Solution. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;