import type { Project } from "../projects";
import orbitalLogo from "../assets/wattuwant/orbital-logo.png";
import wattuwantLogo from "../assets/wattuwant/wuwlogoclear.png";
import wattuwantHome from "../assets/wattuwant/wuwhome.jpg";
import wattuwantPoster from "../assets/wattuwant/wuw_poster.jpg";
import wattuwantReadme from "../assets/wattuwant/wuw_readme.pdf";

const wattuwant: Project = {
    slug: "wattuwant",
    tileTitle: "Orbital (Apollo) | NUS SoC Software Development Project",
    date: "Jun - Aug 2026",
    tileSubtitle: "WattUWant",
    pageTitle: "WattUWant",
    pageSubtitle: "Orbital (Apollo) | NUS SoC Software Development Project",
    logo: { src: orbitalLogo, alt: "Orbital Apollo II logo" },
    image: { src: wattuwantHome, alt: "WattUWant app home screen showing live appliances" },
    hoverBackground: wattuwantLogo,
    gallery: [{ src: wattuwantPoster, alt: "WattUWant project poster" }],
    download: { href: wattuwantReadme, label: "Download project README (PDF)" },
    summary: "A Wi-Fi appliance monitoring and control app with a Gemini chatbot that suggests ways to save electricity.",
    challengesAndSolutions: "Updating...",
    role: (
        <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
            <li>Developed an Expo-Firebase app for monitoring and controlling electrical appliances via Wi-Fi, with a guardrailed Gemini chatbot to suggest electricity-saving actions.</li>
        </ul>
    ),
};

export default wattuwant;
