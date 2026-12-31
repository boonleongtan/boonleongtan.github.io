import "./App.css";
import { FaLinkedin } from "react-icons/fa";
import nusLogo from "./assets/nus-logo.jpg";
import Navbar from "./components/Navbar";

function App() {
    return (
        <>
            <Navbar />

            <main className="mx-auto max-w-3xl px-6 pt-28 pb-24">
                <section className="flex items-center gap-4">
                    <img src={nusLogo} alt="NUS logo" className="h-20" />
                    <div>
                        <h1>Tan Boon Leong</h1>
                        <p>NUS CEG Year 2</p>
                    </div>
                </section>

                <section id="projects" className="min-h-64 scroll-mt-24 pt-16">
                    <h3>Projects</h3>
                    <p>Updating...</p>
                </section>

                <section id="skills" className="min-h-64 scroll-mt-24 pt-16">
                    <h3>Skills</h3>
                    <p>Updating...</p>
                    <p>Frontend: React Router v7, Next.js, Expo</p>
                    <p>Backend: Flask, Firebase, Supabase</p>
                    <p>Hardware: Arduino, ESP32, ESP8266</p>
                </section>

                <section id="contact" className="min-h-64 scroll-mt-24 pt-16">
                    <h3>Contact</h3>
                    <a href="https://www.linkedin.com/in/tanboonleong" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-block rounded-sm text-white hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                        <FaLinkedin size={30} />
                    </a>
                    <p>Updating...</p>
                </section>
            </main>
        </>
    );
}

export default App;
