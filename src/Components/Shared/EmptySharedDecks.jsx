import { Share2 } from "lucide-react";

export default function EmptySharedDecks() {
    return (
        <div className="bg-white border rounded-xl p-10 text-center mt-6">

            <Share2
                size={48}
                className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-900">
                No shared decks
            </h2>

            <p className="text-sm text-gray-500 mt-2">
                Nobody has shared a study deck with you yet.
            </p>

        </div>
    );
}