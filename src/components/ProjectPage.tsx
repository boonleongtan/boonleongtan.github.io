import { useRef, useState } from "react";
import type { Project } from "../projects";

export default function ProjectPage({ project }: { project: Project }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

    return (
        <article className="max-w-5xl">
            <header>
                <h1 className="max-w-4xl text-5xl leading-tight font-bold tracking-tight sm:text-6xl lg:text-7xl">{project.pageTitle}</h1>
                <p className="mt-4 text-slate-400">{project.date}</p>
                {project.pageSubtitle && <p className="mt-2 text-slate-200">{project.pageSubtitle}</p>}
            </header>
            <section className="mt-12 max-w-5xl">
                <h2>Role</h2>
                {project.role}
            </section>
            <section className="mt-12">
                <h2>Challenges and Solutions</h2>
                <p className="mt-2 text-slate-300">{project.challengesAndSolutions}</p>
                {project.gallery && (
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {project.gallery.map(({ src, alt }) => (
                            <button key={src} type="button" aria-label={`Enlarge ${alt}`} onClick={() => {
                                setSelectedImage({ src, alt });
                                dialogRef.current?.showModal();
                            }} className="flex aspect-[4/3] items-center justify-center bg-slate-900 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                                <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain" />
                            </button>
                        ))}
                    </div>
                )}
                {project.download && <a href={project.download.href} download className="mt-6 inline-block text-cyan-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">{project.download.label}</a>}
            </section>
            <dialog ref={dialogRef} onClick={(event) => {
                if (event.target === event.currentTarget) dialogRef.current?.close();
            }} className="m-auto max-h-[95vh] w-[95vw] max-w-[95vw] overflow-y-auto bg-slate-950 p-0 backdrop:bg-black/85">
                <div className="sticky top-0 z-10 flex justify-end p-2">
                    <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close image" className="bg-slate-950 px-3 py-1 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Close</button>
                </div>
                {selectedImage && <img src={selectedImage.src} alt={selectedImage.alt} className="block h-auto w-full" />}
            </dialog>
        </article>
    );
}
