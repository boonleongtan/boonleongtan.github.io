import type { Project } from "../projects";
import huaweiLogo from "../assets/pillkaki/huawei-logo.png";
import pillkakiImage from "../assets/pillkaki/pillkaki.png";
import pillkakiProductImage from "../assets/pillkaki/pillkaki_pdt.png";

const pillkaki: Project = {
    slug: "pillkaki",
    tileTitle: "Huawei Tech4City | 2nd Runner Up",
    date: "Jul - Oct 2026",
    tileSubtitle: "PillKaki (AI-powered Medication Adherence System) - App & Hardware Developer",
    pageTitle: "PillKaki (AI-powered Medication Adherence System) - App & Hardware Developer",
    pageSubtitle: "Huawei Tech4City | 2nd Runner Up",
    logo: { src: huaweiLogo, alt: "Huawei logo" },
    image: { src: pillkakiProductImage, alt: "PillKaki smart pillbox, app, and clinician dashboard" },
    hoverBackground: pillkakiImage,
    summary: "An AI-powered medication system that turns medication labels into schedules and connects a smart pillbox to caregiver and clinician dashboards.",
    challengesAndSolutions: "Updating...",
    role: (
        <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
            <li>Developed an automated medication scanner and scheduler mobile app for caregivers and elderly, using OCR/NLP to convert medication labels into loggable routines.</li>
            <li>Designed, 3D-printed and wired an ESP32 electronic modular pillbox that syncs app reminders and tracks dosage compliance to dashboards for healthcare professionals.</li>
        </ul>
    ),
};

export default pillkaki;
