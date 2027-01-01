import type { Project } from "../projects";
import roboverseLogo from "../assets/roboverse/roboverse-logo.png";
import roboverseArena from "../assets/roboverse/roboverse-actual.jpg";
import roboverseSim from "../assets/roboverse/roboverse-sim.jpg";
import roboverseBarrel from "../assets/roboverse/roboverse-barrel.jpg";
import roboverseBarrel2 from "../assets/roboverse/roboverse-barrel2.jpg";
import roboverseBarrel3 from "../assets/roboverse/roboverse-barrel3.jpg";
import roboverseRos2 from "../assets/roboverse/roboverse-ros2.png";
import roboverseMapping from "../assets/roboverse/roboverse-mapping.png";
import roboverseLanding from "../assets/roboverse/roboverse-landing.png";
import roboverseConvoy from "../assets/roboverse/roboverse-convoy.png";

const roboverse: Project = {
    slug: "roboverse",
    tileTitle: "DSTA BrainHack",
    date: "Jun 2025 & 2026",
    tileSubtitle: "Roboverse 2nd Runner Up",
    pageTitle: "Roboverse 2nd Runner Up",
    pageSubtitle: "DSTA BrainHack",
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
    challengesAndSolutions: "Updating...",
    role: (
        <ul className="mt-2 list-disc pl-5 text-slate-300">
            <li>Semi-finals: Programmed a PX4 drone to autonomously navigate a known maze and identify barrels using YOLO in Gazebo sim. Finals: Programmed mapping drones to lawnmow the arena; HULA drones to track down moving ground targets in the same space.</li>
        </ul>
    ),
};

export default roboverse;
