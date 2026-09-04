import { useState } from "react";
import {
    BookOpen,
    MoreVertical,
    Pencil,
    Share2,
    Trash2
} from "lucide-react";
import { Link } from "react-router-dom";

import DeleteDeckModal from "./DeleteDeckModal";
import EditDeckModal from "./EditDeckModal";
import ShareDeckModal from "./ShareDeckModal";

export default function DeckCard({ deck, onDeleted, onUpdated }) {

    const [menuOpen, setMenuOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [shareOpen, setShareOpen] = useState(false);

    return (
        <>
            <div className="relative bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition">

                {/* Top */}

                <div className="flex items-start justify-between">

                    <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-lg">
                        <BookOpen
                            size={24}
                            className="text-blue-600"
                        />
                    </div>

                    {/* Actions */}

                    <div className="relative">

                        <button
                            type="button"
                            onClick={() =>
                                setMenuOpen(!menuOpen)
                            }
                            className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
                        >
                            <MoreVertical size={20} />
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 top-10 z-20 w-40 bg-white border rounded-lg shadow-lg py-1">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditOpen(true);
                                        setMenuOpen(false);
                                    }}
                                    className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                    <Pencil size={16} />
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShareOpen(true);
                                        setMenuOpen(false);
                                    }}
                                    className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                    <Share2 size={16} />
                                    Share
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setDeleteOpen(true);
                                        setMenuOpen(false);
                                    }}
                                    className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={16} />
                                    Delete
                                </button>

                            </div>
                        )}

                    </div>

                </div>

                {/* Deck information */}

                <h2 className="text-lg font-semibold text-gray-900 mt-4">
                    {deck.title}
                </h2>

                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {deck.description || "No description available."}
                </p>

                {/* Stats */}

                <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
                    <span>
                        {deck.notes?.length || 0} Notes
                    </span>

                    <span>
                        {deck.quizzes?.length || 0} Quizzes
                    </span>
                </div>

                {/* Open */}

                <Link
                    to={`/decks/${deck.id}`}
                    className="inline-flex items-center mt-5 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition"
                >
                    Open Deck
                </Link>

            </div>

            {/* Modals */}

            <DeleteDeckModal
                open={deleteOpen}
                deck={deck}
                onClose={() => setDeleteOpen(false)}
                onDeleted={() => {
                    setDeleteOpen(false);
                    onDeleted?.(deck.id);
                }}
            />

            <EditDeckModal
                open={editOpen}
                deck={deck}
                onClose={() => setEditOpen(false)}
                onUpdated={(updatedDeck) => {
                    setEditOpen(false);
                    onUpdated?.(updatedDeck);
                }}
            />

            <ShareDeckModal
                open={shareOpen}
                deck={deck}
                onClose={() => setShareOpen(false)}
            />

        </>
    );
}