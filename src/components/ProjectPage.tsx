import type { Project } from "../projects";

export default function ProjectPage({ project }: { project: Project }) {
    return (
        <article className="max-w-5xl">
            <header>
                <h1 className="max-w-4xl text-5xl leading-tight font-bold tracking-tight sm:text-6xl lg:text-7xl">{project.subtitle}</h1>
                <p className="mt-4 text-slate-400">{project.date}</p>
                {project.title && <p className="mt-2 text-slate-200">{project.title}</p>}
            </header>
            <section className="mt-12 max-w-5xl">
                <h2>Role</h2>
                {project.content}
            </section>
            <section className="mt-12">
                <h2>Challenges and Solutions</h2>
                {project.gallery && (
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {project.gallery.map(({ src, alt }) => (
                            <div key={src} className="flex aspect-[4/3] items-center justify-center bg-slate-900">
                                <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain" />
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </article>
    );
}
