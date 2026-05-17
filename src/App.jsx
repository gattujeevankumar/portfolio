import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa"

export default function App() {
  return (
    <div className="min-h-screen bg-[#1f2937] text-white font-sans">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-green-400">
          Gattu Jeevan Kumar
        </h1>

        <ul className="flex gap-8 text-gray-300">
          <li className="hover:text-green-400 cursor-pointer">Home</li>
          <li className="hover:text-green-400 cursor-pointer">About</li>
          <li className="hover:text-green-400 cursor-pointer">Projects</li>
          <li className="hover:text-green-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-6xl font-bold leading-tight max-w-4xl">
          Full Stack Developer
        </h1>

        <p className="mt-6 text-xl text-gray-300 max-w-2xl">
          I build modern web applications using React, Node.js,
          Express.js, MongoDB, and JavaScript.
        </p>

        {/* Buttons */}
        <div className="flex gap-6 mt-10">
          <button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-4 rounded-xl text-lg transition">
            View Projects
          </button>

          <button className="border border-gray-500 hover:border-green-400 hover:text-green-400 px-8 py-4 rounded-xl text-lg transition">
            Contact Me
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mt-8 text-3xl">

          <a
            href="https://github.com/"
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            className="hover:text-green-400 transition"
          >
            <FaInstagram />
          </a>

        </div>
      </section>

      {/* About Section */}
      <section className="px-10 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-green-400 mb-8">
            About Me
          </h2>

          <p className="text-lg text-gray-300 leading-8">
            Hello! I'm Gattu Jeevan Kumar, a passionate Full Stack Developer
            who enjoys building modern and responsive web applications.
            I work with React.js, Node.js, Express.js, MongoDB, HTML,
            CSS, and JavaScript to create user-friendly websites and
            scalable backend systems.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-10 py-16 bg-[#111827]">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-400">
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-[#1f2937] p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">
              Frontend
            </h3>

            <p className="text-gray-300">
              React.js, HTML, CSS, JavaScript, Tailwind CSS
            </p>
          </div>

          <div className="bg-[#1f2937] p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">
              Backend
            </h3>

            <p className="text-gray-300">
              Node.js, Express.js, REST APIs
            </p>
          </div>

          <div className="bg-[#1f2937] p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">
              Database
            </h3>

            <p className="text-gray-300">
              MongoDB, MySQL
            </p>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section className="px-10 py-20">
        <h2 className="text-4xl font-bold text-center text-green-400 mb-12">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          <div className="bg-[#111827] p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">
              Portfolio Website
            </h3>

            <p className="text-gray-300 mb-6">
              A full-stack personal portfolio built with React,
              Node.js, Express, and MongoDB.
            </p>

            <button className="bg-green-500 hover:bg-green-600 text-black px-6 py-3 rounded-lg font-semibold">
              View Project
            </button>
          </div>

          <div className="bg-[#111827] p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">
              E-Commerce App
            </h3>

            <p className="text-gray-300 mb-6">
              Modern shopping platform with authentication,
              cart system, and payment integration.
            </p>

            <button className="bg-green-500 hover:bg-green-600 text-black px-6 py-3 rounded-lg font-semibold">
              View Project
            </button>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="px-10 py-20 bg-[#111827]">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-4xl font-bold text-green-400 mb-8">
            Contact Me
          </h2>

          <p className="text-lg text-gray-300 mb-4">
            📧 Email: bablugattu55@gmail.com
          </p>

          <p className="text-lg text-gray-300 mb-10">
            📱 Phone: 6305053811
          </p>

          <form className="flex flex-col gap-6">

            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl bg-[#1f2937] border border-gray-600 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl bg-[#1f2937] border border-gray-600 outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="p-4 rounded-xl bg-[#1f2937] border border-gray-600 outline-none"
            ></textarea>

            <button className="bg-green-500 hover:bg-green-600 text-black font-semibold py-4 rounded-xl">
              Send Message
            </button>

          </form>
        </div>
      </section>
      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-700 text-gray-400">
        © 2026 Gattu Jeevan Kumar. All rights reserved.
      </footer>

    </div>
  )
}