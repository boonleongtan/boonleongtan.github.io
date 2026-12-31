import cLogo from "../assets/c-logo.png";
import cppLogo from "../assets/cpp-logo.png";
import pythonLogo from "../assets/python-logo.png";
import sqlLogo from "../assets/sql-logo.png";
import rr7Logo from "../assets/rr7-logo.png";
import nextLogo from "../assets/next-logo.png";
import expoLogo from "../assets/expo-logo.png";
import flaskLogo from "../assets/flask-logo.png";
import firebaseLogo from "../assets/firebase-logo.png";
import supabaseLogo from "../assets/supabase-logo.png";

export default function Skills() {
    return (
        <section id="skills" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
            <h3>Skills</h3>
            <ul className="list-disc space-y-2 pl-5 text-slate-300">
                <li>
                    Programming:{" "}
                    <span className="inline-flex items-center gap-2 align-middle">
                        {[
                            { name: "C", logo: cLogo },
                            { name: "C++", logo: cppLogo },
                            { name: "Python", logo: pythonLogo },
                            { name: "SQL", logo: sqlLogo },
                        ].map(({ name, logo }) => (
                            <img key={name} src={logo} alt={name} title={name} className="h-6 w-auto" />
                        ))}
                    </span>
                </li>
                <li>
                    App and web:{" "}
                    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 align-middle">
                        {[
                            { name: "React Router v7", logo: rr7Logo },
                            { name: "Next", logo: nextLogo },
                            { name: "Expo", logo: expoLogo },
                            { name: "Flask", logo: flaskLogo },
                            { name: "Firebase", logo: firebaseLogo },
                            { name: "Supabase", logo: supabaseLogo },
                        ].map(({ name, logo }, index) => (
                            <span key={name} className="inline-flex items-center gap-1 whitespace-nowrap">
                                <img src={logo} alt="" className="h-6 max-w-10 rounded-sm bg-white p-0.5 object-contain" />
                                {name}{index < 5 && ","}
                            </span>
                        ))}
                    </span>
                </li>
                <li>Platforms and tools: GitHub, ROS 2, HuggingFace, UnityHub, Power BI</li>
                <li>Hardware: ESP32, RPi, Arduino, ESP8266, Artix-7, MCXC444</li>
                <li>Languages: Proficient in English and Mandarin (both spoken and written)</li>
            </ul>
            <h4 className="mt-6 mb-2 font-semibold">Relevant Coursework</h4>
            <ul className="list-disc space-y-2 pl-5 text-slate-300">
                <li>Data Structures and Algorithms (DSA)</li>
                <li>Real-Time Operating Systems (RTOS)</li>
                <li>Digital Design (Verilog)</li>
                <li>Engineering Principles and Practices (Robotics)</li>
                <li>Machine Learning (ML)</li>
                <li>Undergraduate Research Experience (UREx): Autonomous Drone Swarm (Object detection - April Tags / Edge Impulse FOMO / ESPDetPico)</li>
                <li>In progress: Software Engineering & OOP (Java), Computer Networks</li>
            </ul>
        </section>
    );
}
