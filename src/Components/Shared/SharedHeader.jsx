import { Share2 } from "lucide-react";

export default function SharedHeader() {
    return (
        <div>
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-xl">
                    <Share2
                        size={24}
                        className="text-blue-600"
                    />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Shared Decks
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Study decks that have been shared with you.
                    </p>
                </div>
            </div>
        </div>
    );
}