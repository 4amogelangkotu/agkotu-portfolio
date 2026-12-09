// components/CommandPalette.tsx
// Terminal-style Ctrl+K palette for jumping to sections, projects and links.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allProjects } from '../data/projectsData';
import TerminalWindowBar from './TerminalWindowBar';

interface Command {
    id: string;
    label: string;
    description: string;
    keywords: string;
    run: () => void;
}

interface CommandPaletteProps {
    open: boolean;
    onClose: () => void;
}

const sections = ['about', 'experience', 'education', 'projects', 'contact'];

// Not listed or suggested anywhere: only runs when typed exactly.
// The admin page itself is protected by Supabase Auth and database policies.
const HIDDEN_COMMANDS: Record<string, string> = {
    'sudo admin': '/admin',
};

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const commands = useMemo<Command[]>(() => [
        ...sections.map((section) => ({
            id: `section-${section}`,
            label: `cd ~/${section}`,
            description: `Jump to the ${section} section`,
            keywords: section,
            run: () => navigate({ pathname: '/', hash: `#${section}` }),
        })),
        ...allProjects.map((project) => ({
            id: `project-${project.id}`,
            label: `cd ./projects/${project.id}`,
            description: project.title,
            keywords: `project ${project.title} ${project.techStack.join(' ')}`,
            run: () => navigate(`/project/${project.id}`),
        })),
        {
            id: 'education-page',
            label: 'cat ./coursework',
            description: 'Full list of university modules',
            keywords: 'education coursework modules university uj',
            run: () => navigate('/education'),
        },
        {
            id: 'cv',
            label: 'open ./cv.pdf',
            description: 'Download my CV',
            keywords: 'cv resume download',
            run: () => window.open('/cv.pdf', '_blank'),
        },
        {
            id: 'email',
            label: 'mail amogelangkotu@icloud.com',
            description: 'Send me an email',
            keywords: 'email contact mail',
            run: () => { window.location.href = 'mailto:amogelangkotu@icloud.com'; },
        },
        {
            id: 'github',
            label: 'open github.com/4amogelangkotu',
            description: 'GitHub profile',
            keywords: 'github code repositories',
            run: () => window.open('https://github.com/4amogelangkotu', '_blank', 'noopener'),
        },
        {
            id: 'linkedin',
            label: 'open linkedin.com/in/amogelangkotu',
            description: 'LinkedIn profile',
            keywords: 'linkedin profile',
            run: () => window.open('https://www.linkedin.com/in/amogelangkotu', '_blank', 'noopener'),
        },
    ], [navigate]);

    const normalizedQuery = query.trim().toLowerCase();
    const hiddenRoute = HIDDEN_COMMANDS[normalizedQuery];

    const results = useMemo(() => {
        const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
        if (tokens.length === 0) return commands;
        return commands.filter((command) => {
            const haystack = `${command.label} ${command.description} ${command.keywords}`.toLowerCase();
            return tokens.every((token) => haystack.includes(token));
        });
    }, [commands, normalizedQuery]);

    // Reset and focus each time the palette opens
    useEffect(() => {
        if (!open) return;
        setQuery('');
        setActiveIndex(0);
        requestAnimationFrame(() => inputRef.current?.focus());
    }, [open]);

    if (!open) return null;

    const runCommand = (command?: Command) => {
        if (hiddenRoute) {
            navigate(hiddenRoute);
        } else if (command) {
            command.run();
        } else {
            return;
        }
        onClose();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, results.length - 1));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, 0));
        } else if (event.key === 'Enter') {
            event.preventDefault();
            runCommand(results[activeIndex]);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
        }
    };

    const activeId = results[activeIndex] ? `palette-option-${results[activeIndex].id}` : undefined;

    return (
        <div
            className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-start justify-center px-4 pt-[15vh] font-mono"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Command palette"
                className="w-full max-w-xl bg-[#0d0e0e] border border-gray-700 rounded-lg shadow-2xl shadow-black p-4"
                onClick={(event) => event.stopPropagation()}
            >
                <TerminalWindowBar />

                <div className="flex items-center gap-2 border-b border-gray-800 pb-3">
                    <span className="text-green-400">$</span>
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }}
                        onKeyDown={handleKeyDown}
                        placeholder="type a command or search (e.g. react, contact)"
                        aria-label="Command"
                        aria-controls="palette-results"
                        aria-activedescendant={activeId}
                        role="combobox"
                        aria-expanded="true"
                        autoComplete="off"
                        spellCheck={false}
                        className="flex-1 bg-transparent text-white placeholder-gray-600 outline-none"
                    />
                </div>

                <ul id="palette-results" role="listbox" className="mt-2 max-h-80 overflow-y-auto">
                    {results.map((command, index) => (
                        <li
                            key={command.id}
                            id={`palette-option-${command.id}`}
                            role="option"
                            aria-selected={index === activeIndex}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => runCommand(command)}
                            className={`flex items-baseline justify-between gap-4 px-3 py-2 rounded-md cursor-pointer ${index === activeIndex ? 'bg-green-900/40 text-green-300' : 'text-gray-300'}`}
                        >
                            <span className="truncate">{command.label}</span>
                            <span className="text-xs text-gray-500 truncate shrink-0 max-w-[45%]">{command.description}</span>
                        </li>
                    ))}
                    {results.length === 0 && !hiddenRoute && (
                        <li className="px-3 py-2 text-gray-500">command not found: {query}</li>
                    )}
                </ul>

                <p className="mt-3 pt-3 border-t border-gray-800 text-xs text-gray-600">
                    ↑↓ navigate · ↵ run · esc close
                </p>
            </div>
        </div>
    );
}
