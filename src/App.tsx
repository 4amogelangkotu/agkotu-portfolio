import Header from './components/sections/Header';
import Education from './components/sections/Education';
import Contacts from './components/sections/Contacts';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import LetterGlitch from './components/LetterGlitch';

export default function App() {
  const headerData = {
    name: "Amogelang Gift Kotu",
    title: "Full-Stack Developer",
    about: "I'm a full-stack developer based in Pretoria with a BSc in Information Technology from the University of Johannesburg. At Adapt IT, I build an Electronic Document and Records Management System with .NET and Angular, and demo it to institutions across Africa. In my own time I built Coinstead, a household money app with a Next.js front end and a tested Express and Postgres API, live on Vercel. At university, I built a computer vision system in pure Java without any ML libraries, and a cross-platform trading platform in React, Node.js and Flutter that ranked in UJ's top 20 final-year projects.",
    skillGroups: [
      { category: 'Frontend', skills: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Bootstrap'] },
      { category: 'Backend', skills: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Node.js', 'Express', 'ASP.NET', 'WCF', 'Java', 'C++'] },
      { category: 'Databases', skills: ['PostgreSQL', 'SQL Server', 'SQL', 'OpenSearch', 'Prisma', 'Supabase', 'LINQ'] },
      { category: 'Mobile & Tools', skills: ['Flutter', 'Docker', 'Vercel', 'AWS S3', 'Git'] },
    ]
  };

  return (
    <div className="min-h-screen text-white font-mono w-full overflow-x-hidden">
      {/* Header section with glitch background */}
      <section id="about" className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <LetterGlitch
            glitchSpeed={50}
            centerVignette={false}
            outerVignette={true}
            smooth={true}
            glitchColors={['#2b4539', '#61dca3', '#61b3dc']}
            characters={'AMOGELANG!GIFT@KOTU#$&*()-_+=/[]{};:<>.,0123456789'}
          />
        </div>

        {/* Header content */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-16">
          <Header {...headerData} />
        </div>
      </section>

      {/* Rest of the content without glitch background */}
      <div >
        <Experience />
        <Education />
        <Projects /> {/* Projects component now contains <Link> for navigation */}
      </div>

      <section id="contact" className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <LetterGlitch
            glitchSpeed={50}
            centerVignette={false}
            outerVignette={true}
            smooth={true}
            glitchColors={['#2b4539', '#61dca3', '#61b3dc']}
            characters={'AMOGELANG!GIFT@KOTU#$&*()-_+=/[]{};:<>.,0123456789'}
          />
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <Contacts />
        </div>
      </section>
    </div>
  );
}