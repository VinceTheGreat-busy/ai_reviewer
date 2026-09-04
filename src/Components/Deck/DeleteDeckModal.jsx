import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import api from "../../Client/api";

export default function DeleteDeckModal({
    open,
    deck,
    onClose,
    onDeleted
}) {
    const [loading, setLoading] = useState(false);

    if (!open) {
        return null;
    }

    const handleDelete = async () => {

        setLoading(true);

        try {

            await api.delete(
                `/study-decks/${deck.id}`
            );

            onDeleted();

        } catch (err) {

            console.error(
                "Failed to delete deck:",
                err
            );

            alert(
                err.response?.data?.detail ||
                "Failed to delete deck."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl">

                <div className="flex items-start justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 flex items-center justify-center bg-red-50 rounded-lg">
                            <AlertTriangle
                                size={20}
                                className="text-red-600"
                            />
                        </div>

                        <h2 className="font-semibold text-gray-900">
                            Delete Deck
                        </h2>

                    </div>

                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>

                </div>

                <p className="text-sm text-gray-600 mt-5">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold">
                        "{deck?.title}"
                    </span>
                    ?
                </p>

                <p className="text-xs text-red-500 mt-2">
                    This action cannot be undone.
                </p>

                <div className="flex justify-end gap-3 mt-6">

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={loading}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 disabled:opacity-50"
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete Deck"}
                    </button>

                </div>

            </div>

        </div>
    );
}