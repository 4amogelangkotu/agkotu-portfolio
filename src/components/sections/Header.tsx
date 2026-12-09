// components/Header.tsx (Updated Imports)

import TerminalWindowBar from "../TerminalWindowBar";
// Import from the new utility file instead of directly here
import { skillIcons, faCode } from "../skillIcons";
import Badge from '../Badge';

interface SkillGroup {
    category: string;
    skills: string[];
}

interface HeaderProps {
    name: string;
    title: string;
    about: string;
    skillGroups: SkillGroup[];
}

export default function Header({ name, title, about, skillGroups }: HeaderProps) {
    return (
        <section className="py-12 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="bg-[#0d0e0e] p-8 rounded-lg border border-gray-700">
                    <TerminalWindowBar />
                    <div className="mb-4">
                        <span className="text-green-400">$ aboutme</span>
                    </div>
                    <h1 className="text-5xl text-white font-bold mb-2">{name}</h1>
                    <p className="text-gray-400 mb-4">{title}</p>
                    <p className="text-gray-300 leading-relaxed mb-6">{about}</p>
                    <div className="mb-4">
                        <span className="text-green-400">$ skills --grouped</span>
                    </div>
                    <div className="space-y-4">
                        {skillGroups.map((group) => (
                            <div key={group.category} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                                <h2 className="text-gray-400 text-sm sm:w-32 sm:shrink-0 sm:pt-2">
                                    {group.category}
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <Badge key={skill} icon={skillIcons[skill] || faCode} size="lg">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
