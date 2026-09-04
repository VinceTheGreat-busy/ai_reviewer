import { useEffect, useState } from "react";
import { BookOpen, Brain, Share2 } from "lucide-react";

import DashboardHeader from "../Components/dashboard/DashboardHeader";
import StatsCard from "../Components/dashboard/StatsCard";
import RecentDecks from "../Components/dashboard/RecentDecks";
import QuickActions from "../Components/dashboard/QuickActions";

import api from "../Client/api";

export default function Home() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const response = await api.get("/dashboard/");

                setDashboard(response.data);

            } catch (err) {

                console.error("Failed to load dashboard:", err);

                setError("Failed to load dashboard.");

            } finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen">

            <DashboardHeader />

            <main className="p-6">

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <StatsCard
                        title="Study Decks"
                        value={dashboard.stats.study_decks}
                        icon={BookOpen}
                    />

                    <StatsCard
                        title="Quizzes"
                        value={dashboard.stats.quizzes}
                        icon={Brain}
                    />

                    <StatsCard
                        title="Shared Decks"
                        value={dashboard.stats.shared_decks}
                        icon={Share2}
                    />

                </div>

                {/* QUICK ACTIONS */}

                <QuickActions />

                {/* RECENT DECKS */}

                <RecentDecks
                    decks={dashboard.recent_decks}
                />

            </main>

        </div>
    );
}