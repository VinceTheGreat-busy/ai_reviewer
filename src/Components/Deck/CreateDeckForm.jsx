import { useState } from "react";
import { Save } from "lucide-react";

export default function CreateDeckForm({
    onSubmit,
    loading = false
}) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit({
            title,
            description
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border rounded-xl p-6 space-y-5"
        >

            <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deck Title
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Java Programming"
                    required
                    className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

            </div>

            <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                </label>

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what this deck is about..."
                    rows={4}
                    className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />

            </div>

            <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
            >

                <Save size={18} />

                {loading
                    ? "Creating..."
                    : "Create Deck"
                }

            </button>

        </form>
    );
}