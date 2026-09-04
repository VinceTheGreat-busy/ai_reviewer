import { Bell, UserCircle } from "lucide-react";

export default function DashboardHeader() {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b bg-white">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    ReviewerApp
                </h1>

                <p className="text-sm text-gray-500">
                    Your personal study dashboard
                </p>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                    <Bell size={20} />
                </button>

                <button>
                    <UserCircle
                        size={38}
                        strokeWidth={1.5}
                        className="text-gray-600"
                    />
                </button>
            </div>
        </header>
    );
}