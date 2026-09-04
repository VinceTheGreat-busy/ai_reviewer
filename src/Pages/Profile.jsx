import { useEffect, useState } from "react";
import { Lock, LogOut } from "lucide-react";

import api from "../Client/api";

import ProfileHeader from "../Components/Profile/ProfileHeader";
import ProfileStats from "../Components/Profile/ProfileStats";
import ProfileInfo from "../Components/Profile/ProfileInfo";
import EditProfileModal from "../Components/Profile/EditProfileModal";
import { Link } from "react-router-dom";

export default function Profile() {
    const [user, setUser] = useState(null);

    const [stats, setStats] = useState({
        study_decks: 0,
        quizzes: 0,
        shared_decks: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editOpen, setEditOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const [userResponse, dashboardResponse] =
                    await Promise.all([
                        api.get("/auth/me"),
                        api.get("/dashboard/"),
                    ]);

                setUser(userResponse.data);
                setStats(
                    dashboardResponse.data.stats || {
                        study_decks: 0,
                        quizzes: 0,
                        shared_decks: 0,
                    }
                );

            } catch (err) {
                console.error("Failed to load profile:", err);

                setError(
                    err.response?.data?.detail ||
                    "Failed to load your profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("auth_token");

        window.location.href = "/login";
    };

    if (loading) {
        return (
            <div className="p-6">
                <p className="text-gray-500">
                    Loading your profile...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <p className="text-red-500">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Profile
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Manage your account and reviewer activity.
                </p>
            </div>

            <ProfileHeader
                user={user}
                onEdit={() => setEditOpen(true)}
            />

            <ProfileStats stats={stats} />

            <ProfileInfo user={user} />

            <div className="bg-white border rounded-xl p-6 mt-6">

                <h2 className="text-lg font-semibold text-gray-900">
                    Account Actions
                </h2>

                <div className="mt-5 space-y-3">

                    <button
                        className="flex items-center gap-3 w-full px-4 py-3 text-left rounded-lg hover:bg-gray-50 transition"
                    >
                        <Lock size={19} className="text-gray-500" />

                        <div>
                            <p className="text-sm font-medium text-gray-900">
                                <Link to="/reset-password">Change Password</Link>
                            </p>

                            <p className="text-xs text-gray-500">
                                Update your account password.
                            </p>
                        </div>
                    </button>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-left rounded-lg hover:bg-red-50 transition"
                    >
                        <LogOut size={19} className="text-red-500" />

                        <div>
                            <p className="text-sm font-medium text-red-600">
                                Logout
                            </p>

                            <p className="text-xs text-gray-500">
                                Sign out of your account.
                            </p>
                        </div>
                    </button>

                </div>
            </div>

            <EditProfileModal
                open={editOpen}
                user={user}
                onClose={() => setEditOpen(false)}
                onUpdated={(updatedUser) => {
                    setUser(updatedUser);
                }}
            />

        </div>
    );
}