import { Brain } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyQuizzes() {
    return (
        <div className="bg-white border rounded-xl p-10 text-center mt-4">

            <Brain
                size={48}
                className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-900">
                No quizzes available
            </h2>

            <p className="text-sm text-gray-500 mt-2">
                Create a study deck or upload a document to generate quizzes.
            </p>

            <Link
                to="/decks"
                className="inline-flex items-center mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                View Study Decks
            </Link>

        </div>
    );
}