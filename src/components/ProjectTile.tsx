import type { Project } from "../projects";
import useScrollReveal from "./useScrollReveal";

export default function ProjectTile({ project, href }: { project: Project; href?: string }) {
    const { ref, visible } = useScrollReveal();
    const className = "group relative block overflow-hidden border-l-2 border-slate-700 py-4 pr-3 pl-5";
    const content = (
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-4">
                    {project.logo && <img src={project.logo.src} alt={project.logo.alt} className="size-10 shrink-0 rounded-sm bg-white p-0.5 object-contain" />}
                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap justify-between gap-x-4">
                            <h4 className="font-semibold">{project.tileTitle}</h4>
                            <p className="text-slate-400">{project.date}</p>
                        </div>
                        {project.tileSubtitle && <p className="mt-1 text-slate-200">{project.tileSubtitle}</p>}
                    </div>
                </div>
                {href ? <p className="mt-2 text-slate-300">{project.summary}</p> : project.content}
            </div>
            {project.image && <img src={project.image.src} alt={project.image.alt} className={`self-center rounded-sm bg-white object-contain md:self-auto ${project.slug === "wattuwant" ? "w-[25%] max-w-24 md:w-[11.111%] md:max-w-48" : "w-3/4 max-w-72 md:w-1/3 md:max-w-xl"}`} />}
        </div>
    );

    return href ? (
        <a ref={ref} href={href} className={`${className} hover:border-cyan-300 hover:bg-slate-900/50 focus-visible:border-cyan-300 focus-visible:bg-slate-900/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300`}>
            {project.hoverBackground && (
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-cover bg-center motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${visible ? "opacity-100" : "opacity-0"}`}
                    style={{ backgroundImage: `linear-gradient(90deg, rgb(2 6 23 / 92%), rgb(2 6 23 / 72%)), url(${project.hoverBackground})` }}
                />
            )}
            <div className="relative">{content}</div>
        </a>
    ) : (
        <article className="py-4">{content}</article>
    );
}
