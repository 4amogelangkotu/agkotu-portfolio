// src/pages/ProjectPage.tsx
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { allProjects, type ProjectAccent, type ProjectSectionItem } from '../data/projectsData';
import { skillIcons, faCode } from '../components/skillIcons';
import TerminalCard from '../components/TerminalCard';
import ProjectGallery from '../components/ProjectGallery';
import Badge from '../components/Badge';
import NotFoundPage from './NotFoundPage';

const accentStyles: Record<ProjectAccent, { text: string; highlight: string; button: string }> = {
    green: {
        text: 'text-green-400',
        highlight: 'border-green-800 bg-[#0e2016]/40',
        button: 'hover:border-green-500 hover:shadow-green-500/25 hover:bg-green-900',
    },
    blue: {
        text: 'text-[#3b9bff]',
        highlight: 'border-[#3b9bff]/60 bg-[#007AFF]/10',
        button: 'hover:border-blue-500 hover:shadow-blue-500/25 hover:bg-blue-900',
    },
    red: {
        text: 'text-[#ff4d4d]',
        highlight: 'border-[#ff4d4d]/60 bg-[#ff0000]/10',
        button: 'hover:border-red-500 hover:shadow-red-500/25 hover:bg-red-900',
    },
};

// "My Role" -> "my-role.md"
const toFileName = (title: string) => `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;

// Splits "Web Platform: React, ..." into a bold label and the rest of the sentence.
const splitLabel = (item: string) => {
    const match = item.match(/^([^:.]{2,40}):\s+(.*)$/);
    return match ? { label: match[1], text: match[2] } : { label: null, text: item };
};

function SectionCard({ section, accent, highlighted }: {
    section: ProjectSectionItem;
    accent: ProjectAccent;
    highlighted?: boolean;
}) {
    const styles = accentStyles[accent];

    return (
        <TerminalCard
            command={`cat ./${toFileName(section.title)}`}
            className={highlighted ? styles.highlight : undefined}
        >
            <h2 className="text-xl text-white font-semibold mb-3">{section.title}</h2>
            {section.items.length === 1 ? (
                <p className="text-gray-300 leading-relaxed">{section.items[0]}</p>
            ) : (
                <ul className="space-y-3 text-gray-300 leading-relaxed">
                    {section.items.map((item) => {
                        const { label, text } = splitLabel(item);
                        return (
                            <li key={item} className="flex items-start">
                                <span className={`${styles.text} mr-3 shrink-0`}>&gt;</span>
                                <span>
                                    {label && <span className={`${styles.text} font-semibold`}>{label}: </span>}
                                    {text}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
        </TerminalCard>
    );
}

export default function ProjectPage() {
    const { id } = useParams();
    const projectIndex = allProjects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
        return <NotFoundPage />;
    }

    const project = allProjects[projectIndex];
    const nextProject = allProjects[(projectIndex + 1) % allProjects.length];
    const styles = accentStyles[project.accent];

    const firstRow = project.sections.slice(0, 2);
    const remainingSections = project.sections.slice(2);
    const galleryImages = project.galleryImages ?? [];

    const linkButtonClass = `inline-flex items-center bg-[#161921] border border-gray-700 text-gray-100 px-4 py-2 rounded-md text-sm transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-105 ${styles.button}`;

    return (
        <div className="min-h-screen text-white font-mono w-full bg-black px-6 pt-24 pb-16">
            <title>{`${project.title} | AG Kotu`}</title>

            <div className="max-w-5xl mx-auto space-y-8">
                {/* --- README: title, date, overview, links --- */}
                <TerminalCard command={`cat ./projects/${project.id}/README.md`}>
                    <div className="flex items-center gap-4 mb-6">
                        <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className="w-14 h-14 md:w-16 md:h-16 shrink-0"
                        />
                        <div>
                            <h1 className="text-3xl md:text-4xl text-white font-bold">{project.title}</h1>
                            <p className="text-gray-400 mt-1">{project.date}</p>
                        </div>
                    </div>

                    <div className="text-gray-300 leading-relaxed mb-6">{project.description}</div>

                    {(project.githubLink || project.externalLink) && (
                        <div className="flex flex-wrap gap-4">
                            {project.githubLink && (
                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={linkButtonClass}>
                                    View GitHub Repository
                                    <FontAwesomeIcon icon={faGithub} className="w-4 h-4 ml-2" />
                                </a>
                            )}
                            {project.externalLink && (
                                <a href={project.externalLink} target="_blank" rel="noopener noreferrer" className={linkButtonClass}>
                                    View Project Website
                                    <FontAwesomeIcon icon={faExternalLinkAlt} className="w-4 h-4 ml-2" />
                                </a>
                            )}
                        </div>
                    )}
                </TerminalCard>

                {/* --- STAR write-up --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {firstRow.map((section) => (
                        <SectionCard key={section.title} section={section} accent={project.accent} />
                    ))}
                </div>

                {remainingSections.map((section) => (
                    <SectionCard
                        key={section.title}
                        section={section}
                        accent={project.accent}
                        highlighted={section.title === 'My Role'}
                    />
                ))}

                {/* --- Tech stack --- */}
                <TerminalCard command="ls ./tech-stack">
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                            <Badge key={tech} icon={skillIcons[tech] || faCode} size="lg" accent={project.accent}>{tech}</Badge>
                        ))}
                    </div>
                </TerminalCard>

                {/* --- Gallery --- */}
                {galleryImages.length > 0 && (
                    <TerminalCard command="open ./screenshots">
                        <ProjectGallery key={project.id} images={galleryImages} />
                    </TerminalCard>
                )}

                {/* --- Next project --- */}
                {nextProject.id !== project.id && (
                    <div className="text-right">
                        <Link
                            to={`/project/${nextProject.id}`}
                            className="inline-flex items-center text-gray-400 hover:text-green-400 transition-colors duration-300"
                        >
                            <span className="text-green-400 mr-2">$</span>
                            cd ../{nextProject.id}
                            <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
