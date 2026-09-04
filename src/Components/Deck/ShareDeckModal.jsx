import { useState } from "react";
import { X, Share2 } from "lucide-react";
import api from "../../Client/api";

export default function ShareDeckModal({
    open,
    deck,
    onClose
}) {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    if (!open) {
        return null;
    }

    const handleShare = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage(null);
        setError(null);

        try {

            await api.post(
                "/share-decks/",
                {
                    deck_id: deck.id,
                    email: email
                }
            );

            setMessage(
                "Deck shared successfully."
            );

            setEmail("");

        } catch (err) {

            console.error(
                "Failed to share deck:",
                err
            );

            setError(
                err.response?.data?.detail ||
                "Failed to share deck."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="bg-white rounded-xl w-full max-w-md shadow-xl">

                <div className="flex items-center justify-between p-6 border-b">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-lg">
                            <Share2
                                size={20}
                                className="text-blue-600"
                            />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Share Deck
                            </h2>

                            <p className="text-xs text-gray-500">
                                {deck?.title}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>

                </div>

                <form
                    onSubmit={handleShare}
                    className="p-6"
                >

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        User Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="student@example.com"
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {message && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 text-green-600 rounded-lg text-sm">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-6">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50"
                        >
                            Close
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50"
                        >
                            <Share2 size={16} />

                            {loading
                                ? "Sharing..."
                                : "Share Deck"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}