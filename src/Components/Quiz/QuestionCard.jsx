import AnswerOption from "./AnswerOption";

export default function QuestionCard({
    question,
    selectedAnswer,
    setSelectedAnswer
}) {
    return (
        <div className="bg-white border rounded-xl p-6">

            <h2 className="text-lg font-semibold text-gray-900 leading-7">
                {question.question}
            </h2>

            <div className="space-y-3 mt-6">

                {question.choices.map((choice, index) => (

                    <AnswerOption
                        key={index}
                        choice={choice}
                        selected={selectedAnswer === choice}
                        onClick={() =>
                            setSelectedAnswer(choice)
                        }
                    />

                ))}

            </div>

        </div>
    );
}