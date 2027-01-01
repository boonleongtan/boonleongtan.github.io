import ExperienceTile from "./ExperienceTile";
import tinkertanker from "../experiences/Tinkertanker";

export default function Experiences() {
    return (
        <section id="experiences" className="mt-16 scroll-mt-24 border-t border-slate-800 pt-8">
            <h3>Internship Experience</h3>
            <ExperienceTile {...tinkertanker} />
        </section>
    );
}
