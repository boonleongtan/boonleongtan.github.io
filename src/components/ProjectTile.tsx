import type { Project } from "../projects";

export default function ProjectTile({ project, href }: { project: Project; href?: string }) {
    const className = "block border-l-2 border-slate-700 py-4 pr-3 pl-5";
    const content = (
        <>
            <div className="flex items-center gap-4">
                {project.logo && <img src={project.logo.src} alt={project.logo.alt} className="size-10 shrink-0 rounded-sm bg-white p-0.5 object-contain" />}
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-x-4">
                        <h4 className="font-semibold">{project.title}</h4>
                        <p className="text-slate-400">{project.date}</p>
                    </div>
                    {project.subtitle && <p className="mt-1 text-slate-200">{project.subtitle}</p>}
                </div>
            </div>
            {project.content}
        </>
    );

    return href ? (
        <a href={href} className={`${className} hover:border-cyan-300 hover:bg-slate-900/50 focus-visible:border-cyan-300 focus-visible:bg-slate-900/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300`}>
            {content}
        </a>
    ) : (
        <article className="py-4">{content}</article>
    );
}
