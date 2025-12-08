import { Download, Github, Linkedin, Youtube, Hash } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Full Stack Developer', 'Python Developer', 'Freelancer', 'YouTuber'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-white space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Suriyakaant S R
          </h1>

          <div className="text-2xl md:text-3xl lg:text-4xl font-semibold h-12">
            <span className="text-white">I'm a </span>
            <span className="text-green-400 inline-block animate-pulse">
              {roles[currentRole]}
            </span>
          </div>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl">
            I am an aspiring Software and Business Systems Engineer with hands-on experience in
            Python Full Stack Development, Data Analytics, and Embedded Systems. My passion lies
            in developing intelligent, data-driven web applications and automation solutions, and
            I actively seek opportunities to apply my technical, analytical, and creative skills
            in real-world projects.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
            <a
              href="/myresume1.pdf"
              download="Suriyakaant_SR_Resume.pdf"
              className="inline-flex items-center gap-2 px-8 py-3 bg-green-400 text-gray-900 font-semibold rounded-full hover:bg-transparent hover:text-green-400 border-2 border-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
            >
              <Download size={20} />
              Download CV
            </a>

            <div className="flex gap-4">
              <a
                href="https://github.com/SuriyakaantSR"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-2 border-green-400 text-green-400 rounded-full hover:bg-green-400 hover:text-gray-900 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/suriyakaant-sr/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-2 border-green-400 text-green-400 rounded-full hover:bg-green-400 hover:text-gray-900 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://www.youtube.com/@srsuriyakaant"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-2 border-green-400 text-green-400 rounded-full hover:bg-green-400 hover:text-gray-900 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              >
                <Youtube size={22} />
              </a>
              <a
                href="https://discord.gg/SUe7Qf3t"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-2 border-green-400 text-green-400 rounded-full hover:bg-green-400 hover:text-gray-900 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              >
                <Hash size={22} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-spin-slow"></div>
            <div className="absolute inset-2 rounded-full border-4 border-green-400/50 animate-spin-reverse"></div>
            <div className="absolute inset-4 rounded-full bg-gray-800 overflow-hidden flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-green-400/20 to-transparent flex items-center justify-center text-green-400 text-6xl font-bold">
                SS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
