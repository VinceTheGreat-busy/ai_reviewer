import { useEffect, useState } from "react";

import api from "../../Client/api";

import DeckHeader from "../../Components/Deck/DeckHeader";
import DeckSearch from "../../Components/Deck/DeckSearch";
import DeckGrid from "../../Components/Deck/DeckGrid";
import EmptyDecks from "../../Components/Deck/EmptyDecks";

export default function Decks() {

    const [decks, setDecks] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchDecks = async () => {

            try {

                const response = await api.get(
                    "/study-decks/"
                );

                setDecks(response.data);

            } catch (err) {

                console.error(
                    "Failed to fetch decks:",
                    err
                );

                setError(
                    "Failed to load your study decks."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchDecks();

    }, []);

    const filteredDecks = decks.filter((deck) =>
        deck.title
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="p-6">
                <p className="text-gray-500">
                    Loading your study decks...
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

    return (
        <div className="p-6">

            <DeckHeader />

            <DeckSearch
                search={search}
                setSearch={setSearch}
            />

            <div className="flex items-center justify-between mt-6 mb-2">

                <h2 className="text-sm font-medium text-gray-700">
                    Your Decks
                </h2>

                <span className="text-sm text-gray-500">
                    {filteredDecks.length}{" "}
                    {filteredDecks.length === 1
                        ? "deck"
                        : "decks"
                    }
                </span>

            </div>

            {filteredDecks.length === 0 ? (
                <EmptyDecks
                    searching={search.length > 0}
                />
            ) : (
                <DeckGrid
                    decks={filteredDecks}
                />
            )}

        </div>
    );
}