export default function AnswerOption({
    choice,
    selected,
    onClick
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
                w-full text-left p-4 rounded-xl border-2 transition
                ${selected
                    ? "border-blue-600 bg-blue-50 text-blue-900"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }
            `}
        >
            <div className="flex items-center gap-3">

                <div
                    className={`
                        w-5 h-5 rounded-full border-2 flex items-center justify-center
                        ${selected
                            ? "border-blue-600"
                            : "border-gray-300"
                        }
                    `}
                >
                    {selected && (
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    )}
                </div>

                <span className="text-sm font-medium">
                    {choice}
                </span>

            </div>
        </button>
    );
}