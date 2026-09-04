import { Brain, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuizPreview({ deck }) {

    const quizzes = deck.quizzes || [];

    return (
        <div className="bg-white border rounded-xl p-6">

            <div className="flex items-center gap-4 mb-6">

                <div className="w-12 h-12 flex items-center justify-center bg-purple-50 rounded-lg">

                    <Brain
                        size={24}
                        className="text-purple-600"
                    />

                </div>

                <div>

                    <h2 className="font-semibold text-gray-900">
                        Quiz
                    </h2>

                    <p className="text-sm text-gray-500">
                        {quizzes.length} questions
                    </p>

                </div>

            </div>

            {quizzes.length === 0 ? (

                <p className="text-sm text-gray-500">
                    No quiz questions available.
                </p>

            ) : (

                <>
                    <div className="space-y-3 mb-6">

                        {quizzes.slice(0, 3).map((quiz, index) => (

                            <div
                                key={index}
                                className="p-4 bg-gray-50 rounded-lg"
                            >
                                <p className="text-sm font-medium text-gray-800">
                                    {index + 1}.{" "}
                                    {quiz.question}
                                </p>
                            </div>

                        ))}

                    </div>

                    <Link
                        to={`/quiz/${deck.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition"
                    >
                        Start Quiz
                        <ArrowRight size={16} />
                    </Link>
                </>

            )}

        </div>
    );
}