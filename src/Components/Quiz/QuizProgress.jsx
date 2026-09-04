export default function QuizProgress({
    current,
    total
}) {
    const percentage = (current / total) * 100;

    return (
        <div className="mb-6">

            <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">
                    Question {current} of {total}
                </span>

                <span className="text-gray-500">
                    {Math.round(percentage)}%
                </span>
            </div>

            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                        width: `${percentage}%`
                    }}
                />
            </div>

        </div>
    );
}