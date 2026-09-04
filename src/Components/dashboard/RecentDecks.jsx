import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function RecentDecks({ decks }) {

    return (
        <section className="mt-10">

            <div className="flex items-center justify-between mb-4">

                <h2 className="text-xl font-bold text-gray-900">
                    Recent Decks
                </h2>

                <Link
                    to="/decks"
                    className="text-sm text-blue-600 hover:underline"
                >
                    View all
                </Link>

            </div>

            {decks.length === 0 ? (

                <div className="bg-white border rounded-xl p-8 text-center">

                    <BookOpen
                        size={40}
                        className="mx-auto text-gray-400 mb-3"
                    />

                    <h3 className="font-semibold text-gray-900">
                        No study decks yet
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Create or upload a document to get started.
                    </p>

                    <Link
                        to="/upload"
                        className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Upload Document
                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {decks.map((deck) => (

                        <div
                            key={deck.id}
                            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
                        >

                            <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-lg mb-4">

                                <BookOpen
                                    size={24}
                                    className="text-blue-600"
                                />

                            </div>

                            <h3 className="font-semibold text-lg text-gray-900">
                                {deck.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                {deck.description}
                            </p>

                            <Link
                                to={`/decks/${deck.id}`}
                                className="inline-block mt-5 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800"
                            >
                                Open Deck
                            </Link>

                        </div>

                    ))}

                </div>

            )}

        </section>
    );
}