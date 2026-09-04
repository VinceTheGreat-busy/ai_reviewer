import { Brain } from "lucide-react";

export default function QuizHeader() {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center bg-purple-50 rounded-xl">
                    <Brain size={24} className="text-purple-600" />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Quizzes
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Test your knowledge from your study decks.
                    </p>
                </div>
            </div>
        </div>
    );
}