import ExperienceTile from "./ExperienceTile";
import tinkertankerLogo from "../assets/experiences/tinkertanker-logo.png";
import tinkertankerPears from "../assets/experiences/tinkertanker-pears.png";

export default function Experiences() {
    return (
        <section id="experiences" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
            <h3>Internship Experience</h3>
            <ExperienceTile
                title="Tinkertanker"
                date="Apr 2025 - Jul 2025"
                role="Software and Curriculum Development Intern (Blog)"
                href="https://tinkercademy.com/blog/2025/games-claude-and-a-new-teacher-platform/?sharedUserId=boonleongleon"
                image={tinkertankerLogo}
                hoverBackground={tinkertankerPears}
            >
                <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-300">
                    <li>Redesigned the frontend (React Router v7) of a teacher management system used to schedule teaching staff and track payroll, with a focus on usability.</li>
                    <li>Created Unity and Phaser lesson materials for secondary schools and conducted classes. Mentored secondary student groups in inter-school competitions for the use of micro:bit, Arduino, Husky Lens and other peripherals in their prototypes.</li>
                </ul>
            </ExperienceTile>
        </section>
    );
}
