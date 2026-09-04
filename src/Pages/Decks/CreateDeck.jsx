import { useNavigate } from "react-router-dom";
import { useState } from "react";

import api from "../../Client/api";

import CreateDeckForm from "../../Components/Deck/CreateDeckForm";

export default function CreateDeck() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleCreate = async (data) => {

        setLoading(true);
        setError(null);

        try {

            const response = await api.post(
                "/study-decks/",
                {
                    title: data.title,
                    description: data.description,
                    notes: [],
                    key_points: [],
                    important_words: [],
                    quizzes: [],
                    is_public: false
                }
            );

            navigate(`/decks/${response.data.id}`);

        } catch (err) {

            console.error(
                "Failed to create deck:",
                err
            );

            setError(
                err.response?.data?.detail ||
                "Failed to create deck."
            );

        } finally {

            setLoading(false);

        }

    };

    return (
        <div className="p-6 max-w-3xl mx-auto">

            <div className="mb-6">

                <h1 className="text-2xl font-bold text-gray-900">
                    Create Study Deck
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Create a new deck manually.
                </p>

            </div>

            {error && (
                <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                    {error}
                </div>
            )}

            <CreateDeckForm
                onSubmit={handleCreate}
                loading={loading}
            />

        </div>
    );
}