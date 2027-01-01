import type { ReactNode } from "react";
import huaweiLogo from "./assets/pillkaki/huawei-logo.png";
import pillkakiImage from "./assets/pillkaki/pillkaki.png";
import pillkakiProductImage from "./assets/pillkaki/pillkaki_pdt.png";
import orbitalLogo from "./assets/wattuwant/orbital-logo.png";
import wattuwantLogo from "./assets/wattuwant/wuwlogoclear.png";
import wattuwantHome from "./assets/wattuwant/wuwhome.jpg";
import wattuwantPoster from "./assets/wattuwant/wuw_poster.jpg";
import wattuwantReadme from "./assets/wattuwant/wuw_readme.pdf";
import tilaiLogo from "./assets/tilai/tilai-logo.png";
import tilaiBomberman from "./assets/tilai/tilai-bomberman.png";
import tilaiEvent from "./assets/tilai/tilai-event.png";
import roboverseLogo from "./assets/roboverse/roboverse-logo.png";
import roboverseArena from "./assets/roboverse/roboverse-actual.jpg";
import roboverseSim from "./assets/roboverse/roboverse-sim.jpg";
import roboverseBarrel from "./assets/roboverse/roboverse-barrel.jpg";
import roboverseBarrel2 from "./assets/roboverse/roboverse-barrel2.jpg";
import roboverseBarrel3 from "./assets/roboverse/roboverse-barrel3.jpg";
import roboverseRos2 from "./assets/roboverse/roboverse-ros2.png";
import roboverseMapping from "./assets/roboverse/roboverse-mapping.png";
import roboverseLanding from "./assets/roboverse/roboverse-landing.png";
import roboverseConvoy from "./assets/roboverse/roboverse-convoy.png";

export type Project = {
    slug: string;
    title: string;
    date: string;
    subtitle?: string;
    logo?: { src: string; alt: string };
    image?: { src: string; alt: string };
    hoverBackground?: string;
    summary: string;
    content: ReactNode;
    gallery?: { src: string; alt: string }[];
    download?: { href: string; label: string };
};

export const projects: Project[] = [
    {
        slug: "pillkaki",
        title: "Huawei Tech4City | 2nd Runner Up",
        date: "Jul - Oct 2026",
        subtitle: "PillKaki (AI-powered Medication Adherence System) - App & Hardware Developer",
        logo: { src: huaweiLogo, alt: "Huawei logo" },
        image: { src: pillkakiProductImage, alt: "PillKaki smart pillbox, app, and clinician dashboard" },
        hoverBackground: pillkakiImage,
        summary: "An AI-powered medication system that turns medication labels into schedules and connects a smart pillbox to caregiver and clinician dashboards.",
        content: (
            <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                <li>Developed an automated medication scanner and scheduler mobile app for caregivers and elderly, using OCR/NLP to convert medication labels into loggable routines.</li>
                <li>Designed, 3D-printed and wired an ESP32 electronic modular pillbox that syncs app reminders and tracks dosage compliance to dashboards for healthcare professionals.</li>
            </ul>
        ),
    },
    {
        slug: "wattuwant",
        title: "Orbital (Apollo) | NUS SoC Software Development Project",
        date: "Jun - Aug 2026",
        logo: { src: orbitalLogo, alt: "Orbital Apollo II logo" },
        image: { src: wattuwantHome, alt: "WattUWant app home screen showing live appliances" },
        hoverBackground: wattuwantLogo,
        gallery: [{ src: wattuwantPoster, alt: "WattUWant project poster" }],
        download: { href: wattuwantReadme, label: "Download project README (PDF)" },
        summary: "A Wi-Fi appliance monitoring and control app with a Gemini chatbot that suggests ways to save electricity.",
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
        subtitle: "TIL-AI Finalist",
        logo: { src: tilaiLogo, alt: "TIL-AI logo" },
        image: { src: tilaiEvent, alt: "TIL-AI competition stage and game arena" },
        hoverBackground: tilaiBomberman,
        summary: "An AI challenge spanning computer vision, speech recognition, OCR, retrieval-augmented answers, and autonomous exploration.",
        content: (
            <ul className="mt-2 list-disc pl-5 text-slate-300">
                <li>Tuned and trained models for CV (YOLO), ASR (Whisper), OCR (TrOCR), NLP-RAG (Qwen) to complete challenges. Built agents for Autonomous Exploration via BFS planning, behaviour cloning, PPO, and rule-based heuristics to achieve top 10 AE score in qualifiers.</li>
            </ul>
        ),
    },
    {
        slug: "roboverse",
        title: "DSTA BrainHack",
        date: "Jun 2025 & 2026",
        subtitle: "Roboverse 2nd Runner Up",
        logo: { src: roboverseLogo, alt: "Roboverse logo" },
        image: { src: roboverseArena, alt: "Roboverse drone arena with obstacles and landing markers" },
        hoverBackground: roboverseSim,
        gallery: [
            { src: roboverseSim, alt: "Gazebo simulation of the RoboVerse maze" },
            { src: roboverseArena, alt: "RoboVerse drone arena with obstacles and landing markers" },
            { src: roboverseMapping, alt: "Mapping drone and arena map workflow" },
            { src: roboverseLanding, alt: "HULA drone landing zones shown on the arena map" },
            { src: roboverseConvoy, alt: "Ground robot convoy and tracking drone workflow" },
            { src: roboverseBarrel, alt: "Red barrel detected in the simulated maze" },
            { src: roboverseBarrel2, alt: "Red barrels detected in the simulated maze" },
            { src: roboverseBarrel3, alt: "Yellow barrel detected in the simulated maze" },
            { src: roboverseRos2, alt: "ROS 2 turtlesim and terminal demonstration" },
        ],
        summary: "A drone simulation challenge involving maze navigation, barrel detection, arena mapping, and moving-target tracking.",
        content: (
            <ul className="mt-2 list-disc pl-5 text-slate-300">
                <li>Semi-finals: Programmed a PX4 drone to autonomously navigate a known maze and identify barrels using YOLO in Gazebo sim. Finals: Programmed mapping drones to lawnmow the arena; HULA drones to track down moving ground targets in the same space.</li>
            </ul>
        ),
    },
];
