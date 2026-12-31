import "./App.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";
import nusLogo from "./assets/nus-logo.jpg";
import Navbar from "./components/Navbar";

function App() {
    return (
        <>
            <Navbar />

            <main className="mx-auto max-w-3xl px-6 pt-28 pb-24 leading-relaxed">
                <section className="flex items-center gap-4">
                    <img src={nusLogo} alt="NUS logo" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
                    <div>
                        <h1>Tan Boon Leong</h1>
                        <p>Computer Engineering • Year 2</p>
                        <p>Singapore Citizen</p>
                    </div>
                </section>

                <section id="projects" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Projects and Competitions</h3>
                    <div className="space-y-8">
                        <article>
                            <div className="flex flex-wrap justify-between gap-x-4">
                                <h4 className="font-semibold">Huawei Tech4City | 2nd Runner Up</h4>
                                <p className="text-slate-400">Jul - Oct 2026</p>
                            </div>
                            <p className="mt-1 text-slate-200">PillKaki (AI-powered Medication Adherence System) - App &amp; Hardware Developer</p>
                            <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                                <li>Developed an automated medication scanner and scheduler mobile app for caregivers and elderly, using OCR/NLP to convert medication labels into loggable routines.</li>
                                <li>Designed, 3D-printed and wired an ESP32 electronic modular pillbox that syncs app reminders and tracks dosage compliance to dashboards for healthcare professionals.</li>
                            </ul>
                        </article>
                        <article>
                            <div className="flex flex-wrap justify-between gap-x-4">
                                <h4 className="font-semibold">Orbital (Apollo) | NUS SoC Software Development Project</h4>
                                <p className="text-slate-400">Jun - Aug 2026</p>
                            </div>
                            <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                                <li>Developed an Expo-Firebase app for monitoring and controlling electrical appliances via Wi-Fi, with a guardrailed Gemini chatbot to suggest electricity-saving actions.</li>
                            </ul>
                        </article>
                        <article>
                            <div className="flex flex-wrap justify-between gap-x-4">
                                <h4 className="font-semibold">DSTA BrainHack</h4>
                                <p className="text-slate-400">Jun 2025 &amp; 2026</p>
                            </div>
                            <div className="mt-2 space-y-4">
                                <div>
                                    <p className="font-medium">TIL-AI Finalist</p>
                                    <ul className="mt-2 list-disc pl-5 text-slate-300">
                                        <li>Tuned and trained models for CV (YOLO), ASR (Whisper), OCR (TrOCR), NLP-RAG (Qwen) to complete challenges. Built agents for Autonomous Exploration via BFS planning, behaviour cloning, PPO, and rule-based heuristics to achieve top 10 AE score in qualifiers.</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-medium">Roboverse 2nd Runner Up</p>
                                    <ul className="mt-2 list-disc pl-5 text-slate-300">
                                        <li>Semi-finals: Programmed a PX4 drone to autonomously navigate a known maze and identify barrels using YOLO in Gazebo sim. Finals: Programmed mapping drones to lawnmow the arena; HULA drones to track down moving ground targets in the same space.</li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                <section id="skills" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Skills</h3>
                    <ul className="list-disc space-y-2 pl-5 text-slate-300">
                        <li>Programming: C, C++, Python, SQL</li>
                        <li>App and web: React Router v7, Next, Expo, Flask, Firebase, Supabase</li>
                        <li>Platforms and tools: GitHub, ROS 2, HuggingFace, UnityHub, Power BI</li>
                        <li>Hardware: ESP32, RPi, Arduino, ESP8266, Artix-7, MCXC444</li>
                        <li>Languages: Proficient in English and Mandarin (both spoken and written)</li>
                        <li>Relevant Coursework: Data Structures and Algorithms (DSA), Real-Time Operating Systems (RTOS), Digital Design (Verilog), Engineering Principles and Practices (Robotics), Machine Learning (ML)</li>
                        <li>Undergraduate Research Experience (UREx): Autonomous Drone Swarm (Object detection)</li>
                    </ul>
                </section>

                <section id="experiences" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Internship Experience</h3>
                    <div className="flex flex-wrap justify-between gap-x-4">
                        <h4 className="font-semibold">Tinkertanker</h4>
                        <p className="text-slate-400">Apr 2025 - Jul 2025</p>
                    </div>
                    <p className="mt-1 text-slate-200">Software and Curriculum Development Intern (Blog)</p>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                        <li>Redesigned the frontend (React Router v7) of a teacher management system used to schedule teaching staff and track payroll, with a focus on usability.</li>
                        <li>Created Unity and Phaser lesson materials for secondary schools and conducted classes. Mentored secondary student groups in inter-school competitions for the use of micro:bit, Arduino, Husky Lens and other peripherals in their prototypes.</li>
                    </ul>
                </section>

                <section id="contact" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Contact</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {[
                            { label: "tanboonleong@u.nus.edu", href: "mailto:tanboonleong@u.nus.edu", icon: FaEnvelope },
                            { label: "LinkedIn", href: "https://www.linkedin.com/in/tanboonleong", icon: FaLinkedin },
                            { label: "GitHub", href: "https://github.com/boonleongtan", icon: FaGithub },
                        ].map(({ label, href, icon: Icon }) => (
                            <a key={href} href={href} className="flex min-w-0 items-center gap-3 rounded-sm text-white hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                                <Icon aria-hidden="true" className="shrink-0" size={20} />
                                <span className="break-all">{label}</span>
                            </a>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}

export default App;
