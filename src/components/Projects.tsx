export default function Projects() {
    return (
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
    );
}
