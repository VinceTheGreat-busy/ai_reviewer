import { Brain } from "lucide-react";

export default function QuizHeader({ title }) {
    return (
        <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 flex items-center justify-center bg-purple-50 rounded-xl">
                <Brain
                    size={24}
                    className="text-purple-600"
                />
            </div>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {title}
                </h1>

                <p className="text-sm text-gray-500">
                    Test your knowledge.
                </p>
            </div>
        </div>
    );
}