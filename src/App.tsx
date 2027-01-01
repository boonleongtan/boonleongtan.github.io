import "./App.css";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import nusLogo from "./assets/nus-logo.jpg";
import Navbar from "./components/Navbar";
import ProjectPage from "./components/ProjectPage";
import ProjectTile from "./components/ProjectTile";
import Skills from "./components/Skills";
import ExperienceTile from "./components/ExperienceTile";
import tinkertanker from "./experiences/Tinkertanker";
import { projects } from "./projects";

const contacts = [
    { label: "Email", text: "tanboonleong@u.nus.edu", href: "mailto:tanboonleong@u.nus.edu", icon: FaEnvelope },
    { label: "LinkedIn", text: "LinkedIn", href: "https://www.linkedin.com/in/tanboonleong", icon: FaLinkedin },
    { label: "GitHub", text: "GitHub", href: "https://github.com/boonleongtan", icon: FaGithub },
];

function App() {
    if (window.location.pathname.startsWith("/projects/")) {
        const slug = window.location.pathname.split("/")[2];
        const project = projects.find((item) => item.slug === slug);

        return (
            <>
                <Navbar />
                <main className="mx-auto w-full px-6 pt-28 pb-24 leading-relaxed sm:px-8 lg:px-12">
                    <a href="/#projects" className="mb-6 inline-block rounded-sm border border-slate-700 px-3 py-2 text-cyan-300 hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">← Back to projects</a>
                    {project ? <ProjectPage project={project} /> : <p>Project not found.</p>}
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main id="top" className="mx-auto w-full px-6 pt-28 pb-12 leading-relaxed sm:px-8 lg:px-12">
                <section className="flex items-center gap-4">
                    <img src={nusLogo} alt="NUS logo" className="h-16 w-auto shrink-0 rounded-lg sm:h-20" />
                    <div>
                        <h1>Tan Boon Leong</h1>
                        <p>Computer Engineering • Year 2</p>
                        <p>Singapore Citizen</p>
                    </div>
                </section>

                <p className="mt-6 max-w-2xl text-slate-300">
                    I'm a curious, self-directed learner passionate about bringing software and hardware together, especially in AIoT. I'm also interested in machine learning and training models for computer vision and reinforcement learning.
                </p>
                <div className="mt-4 flex gap-5" aria-label="Contact links">
                    {contacts.map(({ label, href, icon: Icon }) => (
                        <a key={href} href={href} aria-label={label} className="rounded-sm text-white hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                            <Icon aria-hidden="true" size={24} />
                        </a>
                    ))}
                </div>

                <section id="projects" className="mt-10 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Projects and Competitions</h3>
                    <div className="space-y-3">
                        {projects.map((project) => (
                            <ProjectTile key={project.slug} project={project} href={`/projects/${project.slug}`} />
                        ))}
                    </div>
                </section>

                <Skills />

                <section id="experiences" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <h3>Internship Experience</h3>
                    <ExperienceTile {...tinkertanker} />
                </section>

                <section id="contact" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                        {contacts.map(({ text, href, icon: Icon }) => (
                            <a key={href} href={href} className="flex min-w-0 items-center gap-3 rounded-sm text-white hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                                <Icon aria-hidden="true" className="shrink-0" size={20} />
                                <span className="break-all">{text}</span>
                            </a>
                        ))}
                    </div>
                </section>
            </main>
            <footer className="flex items-center justify-between gap-4 px-6 pb-6 text-sm text-slate-400 sm:px-8 lg:px-12">
                <span>© Tan Boon Leong</span>
                <a href="#top" className="rounded-sm text-right hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">Back to top ↑</a>
            </footer>
        </>
    );
}

export default App;
