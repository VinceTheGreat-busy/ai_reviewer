import { Languages } from "lucide-react";

export default function ImportantWordsSection({
    words = []
}) {

    if (!words.length) {
        return (
            <div className="bg-white border rounded-xl p-8 text-center">

                <Languages
                    size={40}
                    className="mx-auto text-gray-400 mb-3"
                />

                <h3 className="font-semibold text-gray-900">
                    No important words available
                </h3>

            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {words.map((word, index) => {

                const term =
                    typeof word === "string"
                        ? word
                        : word.word || word.term;

                const definition =
                    typeof word === "string"
                        ? ""
                        : word.definition || word.meaning;

                return (
                    <div
                        key={index}
                        className="bg-white border rounded-xl p-5"
                    >

                        <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                            {term}
                        </span>

                        {definition && (
                            <p className="text-sm text-gray-600 mt-3 leading-6">
                                {definition}
                            </p>
                        )}

                    </div>
                );

            })}

        </div>
    );
}