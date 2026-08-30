import { Outlet } from "react-router-dom";

import Sidebar from "./ui/Sidebar";
import BottomNav from "./ui/BottomNav";

import { useAuth } from "../Context/AuthProvider";

export default function Layout() {
    const { logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Desktop */}
            <Sidebar onLogout={logout} />

            {/* Main content */}
            <main className="
                min-h-screen
                md:ml-64
                pb-20
                md:pb-0
                p-5
            ">
                <Outlet />
            </main>

            {/* Mobile */}
            <BottomNav />

        </div>
    );
}