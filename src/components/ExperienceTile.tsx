import type { ReactNode } from "react";

type ExperienceTileProps = {
    title: string;
    date: string;
    role: string;
    href: string;
    image?: string;
    children: ReactNode;
};

export default function ExperienceTile({ title, date, role, href, image, children }: ExperienceTileProps) {
    return (
        <a
            href={href}
            className="group relative block overflow-hidden rounded-xl border border-slate-700 bg-slate-900/70 px-5 pt-5 pb-16 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[1.015] motion-safe:focus-visible:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
            <div className="flex items-center gap-3">
                {image && <img src={image} alt="" className="size-10 shrink-0 rounded-full object-cover" />}
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-x-4">
                        <h4 className="font-semibold">{title}</h4>
                        <p className="text-slate-400">{date}</p>
                    </div>
                    <p className="mt-1 text-slate-200">{role}</p>
                </div>
            </div>
            {children}
            <span className="absolute inset-x-0 bottom-0 flex h-12 translate-y-full items-center justify-end bg-cyan-300 px-5 font-semibold text-slate-950 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                Visit blog →
            </span>
        </a>
    );
}
