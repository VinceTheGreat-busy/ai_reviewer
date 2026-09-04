import { CheckCircle, RotateCcw, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuizResult({
    score,
    total,
    onRetry,
    deckId
}) {
    const percentage = Math.round(
        (score / total) * 100
    );

    return (
        <div className="max-w-xl mx-auto text-center">

            <div className="bg-white border rounded-2xl p-8">

                <CheckCircle
                    size={56}
                    className="mx-auto text-green-600 mb-4"
                />

                <h1 className="text-2xl font-bold text-gray-900">
                    Quiz Complete
                </h1>

                <p className="text-gray-500 mt-2">
                    Here's how you performed.
                </p>

                <div className="my-8">

                    <div className="text-5xl font-bold text-gray-900">
                        {score}/{total}
                    </div>

                    <p className="text-lg text-gray-500 mt-2">
                        {percentage}%
                    </p>

                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">

                    <button
                        onClick={onRetry}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        <RotateCcw size={17} />
                        Try Again
                    </button>

                    <Link
                        to={`/decks/${deckId}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border rounded-lg hover:bg-gray-50 transition"
                    >
                        <ArrowLeft size={17} />
                        Back to Deck
                    </Link>

                </div>

            </div>

        </div>
    );
}