import { BookPlus, FileUp, Share2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuickActions() {
    return (
        <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
                Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <Link
                    to="/upload"
                    className="p-5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                    <FileUp size={28} className="mb-3" />

                    <h3 className="font-semibold">
                        Upload Document
                    </h3>

                    <p className="text-sm text-blue-100 mt-1">
                        Generate a reviewer from your document.
                    </p>
                </Link>

                <Link
                    to="/decks/create"
                    className="p-5 bg-white border rounded-xl hover:shadow-md transition"
                >
                    <BookPlus
                        size={28}
                        className="mb-3 text-gray-700"
                    />

                    <h3 className="font-semibold text-gray-900">
                        Create Deck
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Create a study deck manually.
                    </p>
                </Link>

                <Link
                    to="/shared"
                    className="p-5 bg-white border rounded-xl hover:shadow-md transition"
                >
                    <Share2
                        size={28}
                        className="mb-3 text-gray-700"
                    />

                    <h3 className="font-semibold text-gray-900">
                        Shared Decks
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        View decks shared with you.
                    </p>
                </Link>

            </div>
        </section>
    );
}