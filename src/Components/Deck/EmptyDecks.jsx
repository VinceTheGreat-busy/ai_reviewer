import { BookOpen, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyDecks({ searching = false }) {
    return (
        <div className="bg-white border rounded-xl p-10 text-center mt-4">

            <BookOpen
                size={48}
                className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-900">
                {searching
                    ? "No decks found"
                    : "You don't have any study decks yet"
                }
            </h2>

            <p className="text-sm text-gray-500 mt-2">
                {searching
                    ? "Try searching for a different deck."
                    : "Create a deck or upload a document to get started."
                }
            </p>

            {!searching && (
                <Link
                    to="/decks/create"
                    className="inline-flex items-center gap-2 mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    <Plus size={18} />
                    Create Deck
                </Link>
            )}

        </div>
    );
}