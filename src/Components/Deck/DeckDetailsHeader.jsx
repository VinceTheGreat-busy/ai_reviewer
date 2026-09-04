import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function DeckDetailsHeader({ deck }) {
    return (
        <div className="mb-8">

            <Link
                to="/decks"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition mb-5"
            >
                <ArrowLeft size={16} />
                Back to My Decks
            </Link>

            <div className="flex items-start gap-4">

                <div className="w-14 h-14 flex items-center justify-center bg-blue-50 rounded-xl">
                    <BookOpen
                        size={28}
                        className="text-blue-600"
                    />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {deck.title}
                    </h1>

                    <p className="text-gray-500 mt-1">
                        {deck.description || "No description available."}
                    </p>
                </div>

            </div>

        </div>
    );
}