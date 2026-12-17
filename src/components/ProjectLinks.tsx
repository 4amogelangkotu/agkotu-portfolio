import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, type IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { faBook, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import type { ProjectLink, ProjectLinkKind } from '../data/projectsData';

const linkIcons: Record<ProjectLinkKind, IconDefinition> = {
    github: faGithub,
    website: faExternalLinkAlt,
    docs: faBook,
};

// One button per external link of a project; the caller supplies the button styling.
export default function ProjectLinks({ links, className }: { links: ProjectLink[]; className: string }) {
    return (
        <>
            {links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {link.label}
                    <FontAwesomeIcon icon={linkIcons[link.kind]} className="w-4 h-4 ml-2" />
                </a>
            ))}
        </>
    );
}
