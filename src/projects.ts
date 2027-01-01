import type { ReactNode } from "react";
import pillkaki from "./projects/PillKaki";
import wattuwant from "./projects/WattUWant";
import tilai from "./projects/TilAI";
import roboverse from "./projects/RoboVerse";

export type Project = {
    slug: string;
    tileTitle: string;
    date: string;
    tileSubtitle: string;
    pageTitle: string;
    pageSubtitle: string;
    logo?: { src: string; alt: string };
    image?: { src: string; alt: string };
    hoverBackground?: string;
    summary: string;
    role: ReactNode;
    challengesAndSolutions: string;
    gallery?: { src: string; alt: string }[];
    download?: { href: string; label: string };
};

export const projects: Project[] = [pillkaki, wattuwant, tilai, roboverse];
