import type { Project } from "../projects";
import tilaiLogo from "../assets/tilai/tilai-logo.png";
import tilaiBomberman from "../assets/tilai/tilai-bomberman.png";
import tilaiEvent from "../assets/tilai/tilai-event.png";

const tilai: Project = {
    slug: "tilai",
    tileTitle: "DSTA BrainHack",
    date: "Jun 2025 & 2026",
    tileSubtitle: "TIL-AI Finalist",
    pageTitle: "TIL-AI Finalist",
    pageSubtitle: "DSTA BrainHack",
    logo: { src: tilaiLogo, alt: "TIL-AI logo" },
    image: { src: tilaiEvent, alt: "TIL-AI competition stage and game arena" },
    hoverBackground: tilaiBomberman,
    summary: "An AI challenge spanning computer vision, speech recognition, OCR, retrieval-augmented answers, and autonomous exploration.",
    challengesAndSolutions: "Updating...",
    role: (
        <ul className="mt-2 list-disc pl-5 text-slate-300">
            <li>Tuned and trained models for CV (YOLO), ASR (Whisper), OCR (TrOCR), NLP-RAG (Qwen) to complete challenges. Built agents for Autonomous Exploration via BFS planning, behaviour cloning, PPO, and rule-based heuristics to achieve top 10 AE score in qualifiers.</li>
        </ul>
    ),
};

export default tilai;
