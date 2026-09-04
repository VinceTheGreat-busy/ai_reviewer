import { CheckCircle } from "lucide-react";

export default function KeyPointsSection({ points = [] }) {

    if (!points.length) {
        return (
            <div className="bg-white border rounded-xl p-8 text-center">

                <CheckCircle
                    size={40}
                    className="mx-auto text-gray-400 mb-3"
                />

                <h3 className="font-semibold text-gray-900">
                    No key points available
                </h3>

            </div>
        );
    }

    return (
        <div className="bg-white border rounded-xl p-6">

            <div className="space-y-4">

                {points.map((point, index) => (

                    <div
                        key={index}
                        className="flex gap-3"
                    >

                        <CheckCircle
                            size={20}
                            className="text-blue-600 shrink-0 mt-0.5"
                        />

                        <p className="text-gray-700 text-sm leading-6">
                            {typeof point === "string"
                                ? point
                                : point.content || point.text || ""
                            }
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}