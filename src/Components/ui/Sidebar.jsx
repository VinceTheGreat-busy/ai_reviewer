import { NavLink } from "react-router-dom";
import {
    Home,
    BookOpen,
    ClipboardList,
    Upload,
    Plus,
    Settings,
    User,
    LogOut,
    Brain,
} from "lucide-react";

const mainLinks = [
    {
        name: "Home",
        path: "/",
        icon: Home,
    },
    {
        name: "My Decks",
        path: "/decks",
        icon: BookOpen,
    },
    {
        name: "Quizzes",
        path: "/quizzes",
        icon: ClipboardList,
    },
];

const createLinks = [
    {
        name: "Upload",
        path: "/upload",
        icon: Upload,
    },
    {
        name: "New Deck",
        path: "/decks/new",
        icon: Plus,
    },
];

const secondaryLinks = [
    {
        name: "Settings",
        path: "/settings",
        icon: Settings,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: User,
    },
];

function SidebarLink({ name, path, icon: Icon }) {
    return (
        <NavLink
            to={path}
            className={({ isActive }) =>
                `
                flex items-center gap-3
                px-3 py-2.5
                rounded-xl
                text-sm font-medium
                transition-all duration-200

                ${isActive
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-black"
                }
                `
            }
        >
            <Icon size={19} strokeWidth={2} />
            <span>{name}</span>
        </NavLink>
    );
}

export default function Sidebar({ onLogout }) {
    return (
        <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 flex-col p-4">

            {/* Logo */}
            <div className="flex items-center gap-3 px-3 py-4 mb-6">
                <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center">
                    <Brain size={21} />
                </div>

                <div>
                    <h1 className="font-bold text-lg leading-none">
                        Reviewer
                    </h1>

                    <p className="text-xs text-gray-400 mt-1">
                        Study smarter
                    </p>
                </div>
            </div>

            {/* Main */}
            <div className="mb-6">
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Main
                </p>

                <div className="space-y-1">
                    {mainLinks.map((link) => (
                        <SidebarLink
                            key={link.path}
                            {...link}
                        />
                    ))}
                </div>
            </div>

            {/* Create */}
            <div className="mb-6">
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Create
                </p>

                <div className="space-y-1">
                    {createLinks.map((link) => (
                        <SidebarLink
                            key={link.path}
                            {...link}
                        />
                    ))}
                </div>
            </div>

            {/* Secondary */}
            <div>
                <div className="space-y-1">
                    {secondaryLinks.map((link) => (
                        <SidebarLink
                            key={link.path}
                            {...link}
                        />
                    ))}
                </div>
            </div>

            {/* Logout */}
            <div className="mt-auto pt-4 border-t border-gray-100">
                <button
                    onClick={onLogout}
                    className="
                        w-full
                        flex items-center gap-3
                        px-3 py-2.5
                        rounded-xl
                        text-sm font-medium
                        text-gray-600
                        hover:bg-red-50
                        hover:text-red-600
                        transition
                        cursor-pointer
                    "
                >
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}