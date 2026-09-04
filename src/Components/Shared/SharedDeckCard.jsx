import { BookOpen, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function SharedDeckCard({ share }) {

    const deck = share.deck;

    return (
        <div className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-start justify-between">

                <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-lg">
                    <BookOpen
                        size={24}
                        className="text-blue-600"
                    />
                </div>

            </div>

            <h2 className="text-lg font-semibold text-gray-900 mt-4">
                {deck?.title || "Untitled Deck"}
            </h2>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {deck?.description || "No description available."}
            </p>

            {/* Shared by */}

            {share.shared_by && (
                <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">

                    <User size={16} />

                    <span>
                        Shared by {share.shared_by.name}
                    </span>

                </div>
            )}

            {/* Statistics */}

            <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">

                <span>
                    {deck?.notes?.length || 0} Notes
                </span>

                <span>
                    {deck?.quizzes?.length || 0} Quizzes
                </span>

            </div>

            {/* Open */}

            {deck?.id && (
                <Link
                    to={`/decks/${deck.id}`}
                    className="inline-flex items-center mt-5 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition"
                >
                    Open Deck
                </Link>
            )}

        </div>
    );
}