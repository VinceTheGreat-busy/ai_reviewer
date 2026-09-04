import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../../Client/api";

import DeckDetailsHeader from "../../Components/Deck/DeckDetailsHeader";
import DeckTabs from "../../Components/Deck/DeckTabs";
import NotesSection from "../../Components/Deck/NotesSection";
import KeyPointsSection from "../../Components/Deck/KeyPointsSection";
import ImportantWordsSection from "../../Components/Deck/ImportantWordsSection";
import QuizPreview from "../../Components/Deck/QuizPreview";

export default function DeckDetails() {

    const { id } = useParams();

    const [deck, setDeck] = useState(null);
    const [activeTab, setActiveTab] = useState("notes");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchDeck = async () => {

            try {

                const response = await api.get(
                    `/study-decks/${id}`
                );

                setDeck(response.data);

            } catch (err) {

                console.error(
                    "Failed to fetch deck:",
                    err
                );

                setError("Failed to load this deck.");

            } finally {

                setLoading(false);

            }

        };

        fetchDeck();

    }, [id]);

    if (loading) {
        return (
            <div className="p-6">
                <p className="text-gray-500">
                    Loading deck...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <p className="text-red-500">
                    {error}
                </p>
            </div>
        );
    }

    if (!deck) {
        return (
            <div className="p-6">
                <p className="text-gray-500">
                    Deck not found.
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-6xl mx-auto">

            <DeckDetailsHeader
                deck={deck}
            />

            <DeckTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            {activeTab === "notes" && (
                <NotesSection
                    notes={deck.notes}
                />
            )}

            {activeTab === "key_points" && (
                <KeyPointsSection
                    points={deck.key_points}
                />
            )}

            {activeTab === "important_words" && (
                <ImportantWordsSection
                    words={deck.important_words}
                />
            )}

            {activeTab === "quiz" && (
                <QuizPreview
                    deck={deck}
                />
            )}

        </div>
    );
}