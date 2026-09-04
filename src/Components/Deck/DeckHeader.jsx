import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function DeckHeader() {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    My Study Decks
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Manage and review your study materials.
                </p>
            </div>

            <Link
                to="/decks/create"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                <Plus size={18} />
                Create Deck
            </Link>
        </div>
    );
}