const links = [
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Experiences", id: "experiences" },
    { label: "Contact", id: "contact" },
] as const;

export default function Navbar() {
    return (
        <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-10 overflow-x-auto bg-slate-900/95 px-6 py-5 backdrop-blur">
            <div className="mx-auto flex w-max min-w-full max-w-3xl justify-end gap-6">
                {links.map(({ label, id }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        className="shrink-0 whitespace-nowrap text-sm font-medium text-white hover:bg-linear-to-r hover:from-cyan-300 hover:via-blue-400 hover:to-violet-400 hover:bg-clip-text hover:text-transparent hover:underline hover:decoration-cyan-300 hover:underline-offset-8 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    >
                        {label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
