import { BookOpen, Brain, Share2 } from "lucide-react";

export default function ProfileStats({ stats }) {
    const items = [
        {
            label: "Study Decks",
            value: stats.study_decks,
            icon: BookOpen,
        },
        {
            label: "Quizzes",
            value: stats.quizzes,
            icon: Brain,
        },
        {
            label: "Shared Decks",
            value: stats.shared_decks,
            icon: Share2,
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.label}
                        className="bg-white border rounded-xl p-5"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    {item.label}
                                </p>

                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    {item.value}
                                </p>
                            </div>

                            <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center">
                                <Icon
                                    size={22}
                                    className="text-blue-600"
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}