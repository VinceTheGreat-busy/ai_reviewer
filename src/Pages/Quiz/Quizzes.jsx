import { useEffect, useState } from "react";

import api from "../../Client/api";

import QuizHeader from "../../Components/Quizzes/QuizHeader";
import QuizSearch from "../../Components/Quizzes/QuizSearch";
import QuizGrid from "../../Components/Quizzes/QuizGrid";
import EmptyQuizzes from "../../Components/Quizzes/EmptyQuizzes";

export default function Quizzes() {

    const [decks, setDecks] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchQuizzes = async () => {

            try {

                const response = await api.get(
                    "/study-decks/"
                );

                setDecks(response.data);

            } catch (err) {

                console.error(
                    "Failed to fetch quizzes:",
                    err
                );

                setError(
                    err.response?.data?.detail ||
                    "Failed to load quizzes."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchQuizzes();

    }, []);

    /*
     * Only show decks that actually contain quizzes.
     */
    const quizDecks = decks.filter(
        (deck) =>
            deck.quizzes &&
            deck.quizzes.length > 0
    );

    /*
     * Search by deck title.
     */
    const filteredDecks = quizDecks.filter(
        (deck) =>
            deck.title
                ?.toLowerCase()
                .includes(search.toLowerCase())
    );

    /*
     * Total number of questions.
     */
    const totalQuestions = quizDecks.reduce(
        (total, deck) =>
            total + (deck.quizzes?.length || 0),
        0
    );

    if (loading) {
        return (
            <div className="p-6">
                <p className="text-gray-500">
                    Loading quizzes...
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

            <QuizHeader />

            <QuizSearch
                search={search}
                setSearch={setSearch}
            />

            <div className="flex items-center justify-between mt-6 mb-2">

                <h2 className="text-sm font-medium text-gray-700">
                    Your Quizzes
                </h2>

                <div className="flex items-center gap-4 text-sm text-gray-500">

                    <span>
                        {filteredDecks.length}{" "}
                        {filteredDecks.length === 1
                            ? "quiz"
                            : "quizzes"}
                    </span>

                    <span>
                        {totalQuestions} questions
                    </span>

                </div>

            </div>

            {filteredDecks.length === 0 ? (

                <EmptyQuizzes />

            ) : (

                <QuizGrid
                    decks={filteredDecks}
                />

            )}

        </div>
    );
}