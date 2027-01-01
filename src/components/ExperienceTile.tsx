import type { ReactNode } from "react";
import useScrollReveal from "./useScrollReveal";

type ExperienceTileProps = {
    title: string;
    date: string;
    role: string;
    href: string;
    image?: string;
    hoverBackground?: string;
    children: ReactNode;
};

export default function ExperienceTile({ title, date, role, href, image, hoverBackground, children }: ExperienceTileProps) {
    const { ref, visible } = useScrollReveal();
    return (
        <a
            ref={ref}
            href={href}
            className="group relative block overflow-hidden rounded-xl border border-slate-700 bg-slate-900/70 px-5 pt-5 pb-16 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[1.015] motion-safe:focus-visible:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
            {hoverBackground && (
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-cover bg-center motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${visible ? "opacity-100" : "opacity-0"}`}
                    style={{ backgroundImage: `linear-gradient(rgb(2 6 23 / 70%), rgb(2 6 23 / 70%)), url(${hoverBackground})` }}
                />
            )}
            <div className="relative flex items-center gap-3">
                {image && <img src={image} alt="" className="size-10 shrink-0 rounded-full object-cover" />}
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-x-4">
                        <h4 className="font-semibold">{title}</h4>
                        <p className="text-slate-400">{date}</p>
                    </div>
                    <p className="mt-1 text-slate-200">{role}</p>
                </div>
            </div>
            <div className="relative">{children}</div>
            <span className={`absolute inset-x-0 bottom-0 z-10 flex h-12 items-center justify-end bg-cyan-300 px-5 font-semibold text-slate-950 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0 ${visible ? "translate-y-0" : "translate-y-full"}`}>
                Visit blog →
            </span>
        </a>
    );
}
