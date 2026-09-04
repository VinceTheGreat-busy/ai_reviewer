import { useEffect, useState } from "react";

import api from "../../Client/api";

import SharedHeader from "../../Components/Shared/SharedHeader";
import SharedDeckGrid from "../../Components/Shared/SharedDeckGrid";
import EmptySharedDecks from "../../Components/Shared/EmptySharedDecks";

export default function SharedDecks() {

    const [shares, setShares] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchSharedDecks = async () => {

            try {

                const response = await api.get(
                    "/share-decks/"
                );

                setShares(response.data);

            } catch (err) {

                console.error(
                    "Failed to fetch shared decks:",
                    err
                );

                setError(
                    err.response?.data?.detail ||
                    "Failed to load shared decks."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchSharedDecks();

    }, []);

    if (loading) {
        return (
            <div className="p-6">

                <p className="text-gray-500">
                    Loading shared decks...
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
        <div className="p-6 max-w-7xl mx-auto">

            <SharedHeader />

            <div className="flex items-center justify-between mt-8">

                <h2 className="text-sm font-medium text-gray-700">
                    Shared With Me
                </h2>

                <span className="text-sm text-gray-500">
                    {shares.length}{" "}
                    {shares.length === 1
                        ? "deck"
                        : "decks"
                    }
                </span>

            </div>

            {shares.length === 0 ? (
                <EmptySharedDecks />
            ) : (
                <SharedDeckGrid
                    shares={shares}
                />
            )}

        </div>
    );
}