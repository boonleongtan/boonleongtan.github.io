import cLogo from "../assets/skills/c-logo.png";
import cppLogo from "../assets/skills/cpp-logo.png";
import pythonLogo from "../assets/skills/python-logo.png";
import sqlLogo from "../assets/skills/sql-logo.png";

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
                <li>App and web: React Router v7, Next, Expo, Flask, Firebase, Supabase</li>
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
