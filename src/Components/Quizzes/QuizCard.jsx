import { Brain, BookOpen, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuizCard({ deck }) {
    const quizCount = deck.quizzes?.length || 0;

    return (
        <div className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-start justify-between">

                <div className="w-12 h-12 flex items-center justify-center bg-purple-50 rounded-lg">
                    <Brain
                        size={24}
                        className="text-purple-600"
                    />
                </div>

                <span className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {quizCount} {quizCount === 1 ? "Question" : "Questions"}
                </span>

            </div>

            <h2 className="text-lg font-semibold text-gray-900 mt-4">
                {deck.title}
            </h2>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {deck.description || "Test your knowledge with this quiz."}
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                <BookOpen size={16} />
                <span>
                    From {deck.title}
                </span>
            </div>

            <Link
                to={`/quiz/${deck.id}`}
                className="inline-flex items-center justify-center gap-2 w-full mt-5 px-4 py-2.5 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition"
            >
                <Play size={16} />
                Start Quiz
            </Link>

        </div>
    );
}