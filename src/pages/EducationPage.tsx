// src/pages/EducationPage.tsx

import ShinyText from "@/components/ShinyText";
import TerminalWindowBar from "@/components/TerminalWindowBar";
import { degree, courses } from "@/data/educationData";
import { skillIcons, FontAwesomeIcon, faCode } from "@/components/skillIcons";
import Badge from '@/components/Badge';

export default function EducationPage() {
    return (
        <div className="min-h-screen text-white font-mono w-full p-6 md:p-10 bg-black">
            <title>Education | AG Kotu</title>

            <div className="max-w-4xl mx-auto py-10">
                <div className="text-center mb-10">
                    <ShinyText
                        text="Education"
                        disabled={false}
                        speed={3}
                        className="text-4xl md:text-5xl font-bold"
                        as="h1"
                    />
                </div>

                <div className="bg-[#0d0e0e] p-8 rounded-lg border border-gray-700 mb-8">
                    <TerminalWindowBar />
                    <div className="mb-4">
                        <span className="text-green-400">$ degree --info</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <img
                            src={degree.logo}
                            alt={`${degree.institution} logo`}
                            className="w-14 h-14 rounded-full shrink-0 bg-white"
                        />
                        <div>
                            <h2 className="text-2xl font-bold">{degree.institution}</h2>
                            <p className="text-gray-300">
                                {degree.qualification}
                            </p>
                            <p className="text-gray-400 text-sm">{degree.date}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-[#0d0e0e] p-8 rounded-lg border border-gray-700">
                    <TerminalWindowBar />
                    <div className="mb-6">
                        <span className="text-green-400">$ ls ./coursework</span>
                    </div>
                    <ul className="divide-y divide-gray-800">
                        {courses.map((course) => (
                            <li
                                key={course.name}
                                className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                            >
                                <h3 className="text-gray-100 flex items-center gap-3">
                                    <FontAwesomeIcon icon={course.icon} className="w-4 h-4 text-green-400 shrink-0" />
                                    {course.name}
                                </h3>
                                <div className="flex flex-wrap gap-2 md:justify-end">
                                    {course.tech.map((tech) => (
                                        <Badge key={tech} icon={skillIcons[tech] || faCode}>{tech}</Badge>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
