import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export default function QuizNavigation({
    currentIndex,
    total,
    selectedAnswer,
    onPrevious,
    onNext,
    onFinish
}) {
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === total - 1;

    return (
        <div className="flex items-center justify-between mt-6">

            <button
                type="button"
                onClick={onPrevious}
                disabled={isFirst}
                className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
                <ArrowLeft size={17} />
                Previous
            </button>

            {isLast ? (

                <button
                    type="button"
                    onClick={onFinish}
                    disabled={!selectedAnswer}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                    Finish Quiz
                    <Check size={17} />
                </button>

            ) : (

                <button
                    type="button"
                    onClick={onNext}
                    disabled={!selectedAnswer}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                    Next
                    <ArrowRight size={17} />
                </button>

            )}

        </div>
    );
}