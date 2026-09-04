import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../../Client/api";

import QuizHeader from "../../Components/Quiz/QuizHeader";
import QuizProgress from "../../Components/Quiz/QuizProgress";
import QuestionCard from "../../Components/Quiz/QuestionCard";
import QuizNavigation from "../../Components/Quiz/QuizNavigation";
import QuizResult from "../../Components/Quiz/QuizResult";

export default function Quiz() {

    const { id } = useParams();

    const [deck, setDeck] = useState(null);

    const [currentIndex, setCurrentIndex] = useState(0);

    const [answers, setAnswers] = useState({});

    const [finished, setFinished] = useState(false);

    const [score, setScore] = useState(0);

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
                    "Failed to fetch quiz:",
                    err
                );

                setError(
                    "Failed to load the quiz."
                );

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
                    Loading quiz...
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

    const quizzes = deck?.quizzes || [];

    if (quizzes.length === 0) {
        return (
            <div className="p-6 max-w-3xl mx-auto">

                <QuizHeader
                    title={`${deck.title} Quiz`}
                />

                <div className="bg-white border rounded-xl p-8 text-center">

                    <h2 className="font-semibold text-gray-900">
                        No quiz questions
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        This deck doesn't have any quiz questions yet.
                    </p>

                </div>

            </div>
        );
    }

    if (finished) {
        return (
            <div className="p-6 max-w-3xl mx-auto">

                <QuizResult
                    score={score}
                    total={quizzes.length}
                    deckId={id}
                    onRetry={() => {
                        setAnswers({});
                        setCurrentIndex(0);
                        setScore(0);
                        setFinished(false);
                    }}
                />

            </div>
        );
    }

    const currentQuestion = quizzes[currentIndex];

    const selectedAnswer =
        answers[currentIndex] || "";

    const setSelectedAnswer = (answer) => {

        setAnswers((previous) => ({
            ...previous,
            [currentIndex]: answer
        }));

    };

    const handlePrevious = () => {

        if (currentIndex > 0) {
            setCurrentIndex(
                currentIndex - 1
            );
        }

    };

    const handleNext = () => {

        if (currentIndex < quizzes.length - 1) {
            setCurrentIndex(
                currentIndex + 1
            );
        }

    };

    const handleFinish = () => {

        let finalScore = 0;

        quizzes.forEach((quiz, index) => {

            if (
                answers[index] === quiz.answer
            ) {
                finalScore++;
            }

        });

        setScore(finalScore);
        setFinished(true);

    };

    return (
        <div className="p-6 max-w-3xl mx-auto">

            <QuizHeader
                title={`${deck.title} Quiz`}
            />

            <QuizProgress
                current={currentIndex + 1}
                total={quizzes.length}
            />

            <QuestionCard
                question={currentQuestion}
                selectedAnswer={selectedAnswer}
                setSelectedAnswer={setSelectedAnswer}
            />

            <QuizNavigation
                currentIndex={currentIndex}
                total={quizzes.length}
                selectedAnswer={selectedAnswer}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onFinish={handleFinish}
            />

        </div>
    );
}