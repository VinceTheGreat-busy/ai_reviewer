import { User, Pencil } from "lucide-react";

export default function ProfileHeader({ user, onEdit }) {
    return (
        <div className="bg-white border rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                        <User size={38} className="text-blue-600" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {user?.name || "User"}
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            {user?.email || "No email available"}
                        </p>
                    </div>
                </div>

                <button
                    onClick={onEdit}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                >
                    <Pencil size={16} />
                    Edit Profile
                </button>

            </div>
        </div>
    );
}