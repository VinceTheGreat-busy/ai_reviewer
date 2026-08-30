import { NavLink } from "react-router-dom";
import {
    Home,
    BookOpen,
    Plus,
    ClipboardList,
    User,
} from "lucide-react";

const links = [
    {
        name: "Home",
        path: "/",
        icon: Home,
    },
    {
        name: "Decks",
        path: "/decks",
        icon: BookOpen,
    },
    {
        name: "Create",
        path: "/upload",
        icon: Plus,
        create: true,
    },
    {
        name: "Quiz",
        path: "/quizzes",
        icon: ClipboardList,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: User,
    },
];

export default function BottomNav() {
    return (
        <nav className="
            md:hidden
            fixed bottom-0 left-0 right-0
            z-50
            bg-white/95
            backdrop-blur-md
            border-t border-gray-200
            px-2
            pb-[env(safe-area-inset-bottom)]
        ">
            <div className="h-16 flex items-center justify-around">

                {links.map((link) => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `
                                relative
                                flex flex-col
                                items-center
                                justify-center
                                gap-1
                                w-16
                                h-full
                                text-xs
                                transition
                                ${
                                    isActive
                                        ? "text-black"
                                        : "text-gray-400"
                                }
                                `
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {link.create ? (
                                        <div
                                            className="
                                                -mt-7
                                                w-12 h-12
                                                rounded-full
                                                bg-black
                                                text-white
                                                flex items-center justify-center
                                                shadow-lg
                                                border-4 border-white
                                            "
                                        >
                                            <Icon size={22} />
                                        </div>
                                    ) : (
                                        <Icon
                                            size={21}
                                            strokeWidth={
                                                isActive ? 2.5 : 2
                                            }
                                        />
                                    )}

                                    <span
                                        className={
                                            link.create
                                                ? "mt-1 font-medium"
                                                : "font-medium"
                                        }
                                    >
                                        {link.name}
                                    </span>

                                    {isActive && !link.create && (
                                        <span className="
                                            absolute
                                            bottom-1
                                            w-1 h-1
                                            rounded-full
                                            bg-black
                                        " />
                                    )}
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
}