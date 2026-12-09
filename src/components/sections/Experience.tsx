// components/Experience.tsx

import ShinyText from "../ShinyText";
import TerminalWindowBar from "../TerminalWindowBar";
import { allExperience } from "../../data/experienceData";
import { skillIcons, faCode } from "../skillIcons";
import Badge from '../Badge';

export default function Experience() {
    return (
        <section id="experience" className="py-12 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <ShinyText
                        text="Experience"
                        disabled={false}
                        speed={3}
                        className="text-4xl font-bold"
                        as="h2"
                    />
                </div>

                {allExperience.map((job) => (
                    <div
                        key={job.id}
                        className="mb-12 bg-[#0d0e0e] p-8 rounded-lg border border-gray-700 last:mb-0"
                    >
                        <TerminalWindowBar />
                        <div className="mb-4 mt-4">
                            <span className="text-green-400">$ experience --company={job.id}</span>
                        </div>

                        <h3 className="text-3xl text-white font-bold mb-1">{job.role}</h3>
                        <p className="text-green-300 mb-1">{job.company} · {job.location}</p>
                        <p className="text-gray-400 mb-6">{job.date}</p>

                        <div className="mb-4">
                            <span className="text-green-400">$ role --describe</span>
                        </div>
                        <div className="mb-6 space-y-4 text-gray-300 leading-relaxed">
                            {job.roleDescription.split('\n\n').map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>

                        <div className="mb-4">
                            <span className="text-green-400">$ project --overview</span>
                        </div>
                        <p className="mb-6 text-gray-300 leading-relaxed">{job.projectOverview}</p>

                        <div className="mb-4">
                            <span className="text-green-400">$ tech-stack</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {job.techStack.map((tech) => (
                                <Badge key={tech} icon={skillIcons[tech] || faCode}>{tech}</Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
