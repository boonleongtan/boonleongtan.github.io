import type { ReactNode } from "react";

export type Project = {
    slug: string;
    title: string;
    date: string;
    content: ReactNode;
};

export const projects: Project[] = [
    {
        slug: "pillkaki",
        title: "Huawei Tech4City | 2nd Runner Up",
        date: "Jul - Oct 2026",
        content: (
            <>
                <p className="mt-1 text-slate-200">PillKaki (AI-powered Medication Adherence System) - App &amp; Hardware Developer</p>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                    <li>Developed an automated medication scanner and scheduler mobile app for caregivers and elderly, using OCR/NLP to convert medication labels into loggable routines.</li>
                    <li>Designed, 3D-printed and wired an ESP32 electronic modular pillbox that syncs app reminders and tracks dosage compliance to dashboards for healthcare professionals.</li>
                </ul>
            </>
        ),
    },
    {
        slug: "wattuwant",
        title: "Orbital (Apollo) | NUS SoC Software Development Project",
        date: "Jun - Aug 2026",
        content: (
            <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                <li>Developed an Expo-Firebase app for monitoring and controlling electrical appliances via Wi-Fi, with a guardrailed Gemini chatbot to suggest electricity-saving actions.</li>
            </ul>
        ),
    },
    {
        slug: "tilai",
        title: "DSTA BrainHack",
        date: "Jun 2025 & 2026",
        content: (
            <div className="mt-2">
                <p className="font-medium">TIL-AI Finalist</p>
                <ul className="mt-2 list-disc pl-5 text-slate-300">
                    <li>Tuned and trained models for CV (YOLO), ASR (Whisper), OCR (TrOCR), NLP-RAG (Qwen) to complete challenges. Built agents for Autonomous Exploration via BFS planning, behaviour cloning, PPO, and rule-based heuristics to achieve top 10 AE score in qualifiers.</li>
                </ul>
            </div>
        ),
    },
    {
        slug: "roboverse",
        title: "DSTA BrainHack",
        date: "Jun 2025 & 2026",
        content: (
            <div className="mt-2">
                <p className="font-medium">Roboverse 2nd Runner Up</p>
                <ul className="mt-2 list-disc pl-5 text-slate-300">
                    <li>Semi-finals: Programmed a PX4 drone to autonomously navigate a known maze and identify barrels using YOLO in Gazebo sim. Finals: Programmed mapping drones to lawnmow the arena; HULA drones to track down moving ground targets in the same space.</li>
                </ul>
            </div>
        ),
    },
];
