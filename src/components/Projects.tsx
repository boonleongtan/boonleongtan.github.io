import { projects } from "../projects";
import ProjectTile from "./ProjectTile";

export default function Projects() {
    return (
        <section id="projects" className="mt-10 scroll-mt-24 border-t border-slate-800 pt-8">
            <h3>Projects and Competitions</h3>
            <div className="space-y-3">
                {projects.map((project) => (
                    <ProjectTile key={project.slug} project={project} href={`/projects/${project.slug}`} />
                ))}
            </div>
        </section>
    );
}
