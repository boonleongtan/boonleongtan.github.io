import navbarAvatar from "../assets/navbar-avatar.png";

const links = [
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Experiences", id: "experiences" },
    { label: "Contact", id: "contact" },
] as const;

export default function Navbar() {
    return (
        <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-10 h-[60px] overflow-x-auto bg-slate-900/95 px-6 backdrop-blur sm:px-8 lg:px-12">
            <div className="mx-auto flex h-full min-w-max items-center justify-between gap-6">
                <a href="/" className="group flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-sm font-medium text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                    <img src={navbarAvatar} alt="" className="size-7 rounded-full object-cover" />
                    <span className="group-hover:bg-linear-to-r group-hover:from-cyan-300 group-hover:via-blue-400 group-hover:to-violet-400 group-hover:bg-clip-text group-hover:text-transparent">Tan Boon Leong</span>
                </a>
                <div className="flex gap-6">
                    {links.map(({ label, id }) => (
                        <a
                            key={id}
                            href={`/#${id}`}
                            className="shrink-0 whitespace-nowrap text-sm font-medium text-white hover:bg-linear-to-r hover:from-cyan-300 hover:via-blue-400 hover:to-violet-400 hover:bg-clip-text hover:text-transparent hover:underline hover:decoration-cyan-300 hover:underline-offset-8 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                        >
                            {label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
