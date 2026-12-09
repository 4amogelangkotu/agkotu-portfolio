// components/Education.tsx

import ShinyText from "../ShinyText";
import TerminalWindowBar from "../TerminalWindowBar";
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faRankingStar } from "@fortawesome/free-solid-svg-icons";
import { degree, highSchool, courses } from "../../data/educationData";
import Badge from '../Badge';

export default function Education() {
    const featuredCourses = courses.filter((course) => course.featured);

    return (
        <section id="education" className="py-12 px-6 bg-linear-to-b from-black to-[#161921]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <ShinyText
                        text="Education"
                        disabled={false}
                        speed={3}
                        className="text-4xl font-bold"
                        as="h2"
                    />
                </div>

                <div className="bg-[#0d0e0e] p-8 rounded-lg border border-gray-700">
                    <TerminalWindowBar />
                    <div className="mb-4 mt-4">
                        <span className="text-green-400">$ education --degree</span>
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                        <img
                            src={degree.logo}
                            alt={`${degree.institution} logo`}
                            className="w-14 h-14 md:w-16 md:h-16 rounded-full shrink-0 bg-white"
                        />
                        <div>
                            <h3 className="text-2xl md:text-3xl text-white font-bold">{degree.institution}</h3>
                            <p className="text-green-300">{degree.qualification}</p>
                            <p className="text-gray-400 text-sm">{degree.date}</p>
                        </div>
                    </div>

                    <div className="mb-4">
                        <span className="text-green-400">$ highlights</span>
                    </div>
                    <ul className="mb-6 space-y-2 text-gray-300">
                        {degree.highlights.map((highlight) => (
                            <li key={highlight.text} className="flex items-start">
                                <FontAwesomeIcon icon={faRankingStar} className="w-4 h-4 mr-3 mt-1 text-green-400 shrink-0" />
                                <Link
                                    to={highlight.link}
                                    className="hover:text-green-400 underline decoration-gray-600 underline-offset-4 transition-colors duration-300"
                                >
                                    {highlight.text}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mb-4">
                        <span className="text-green-400">$ ls ./key-modules</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-8">
                        {featuredCourses.map((course) => (
                            <Badge key={course.name} icon={course.icon}>{course.name}</Badge>
                        ))}
                    </div>

                    <Link
                        to="/education"
                        className="inline-flex items-center bg-green-900 text-green-100 px-4 py-2 rounded-md text-sm font-bold tracking-wider border border-transparent transition-all duration-300 ease-in-out hover:border-green-400 hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 hover:bg-green-800"
                    >
                        View all {courses.length} modules
                        <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 ml-2" />
                    </Link>

                    <div className="mt-8 pt-6 border-t border-gray-800">
                        <div className="mb-3">
                            <span className="text-green-400">$ education --school</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <img
                                src={highSchool.logo}
                                alt={`${highSchool.institution} logo`}
                                className="w-10 h-10 rounded-full shrink-0 bg-white"
                            />
                            <div>
                                <h3 className="text-white font-semibold">{highSchool.institution}</h3>
                                <p className="text-gray-400 text-sm">
                                    {highSchool.qualification} · {highSchool.date}
                                </p>
                            </div>
                        </div>
                        <ul className="mt-3 space-y-1 text-gray-300 text-sm">
                            {highSchool.highlights.map((highlight) => (
                                <li key={highlight} className="flex items-start">
                                    <span className="text-green-700 mr-3 shrink-0">&gt;</span>
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
