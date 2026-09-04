import { Search } from "lucide-react";

export default function DeckSearch({ search, setSearch }) {
    return (
        <div className="relative mt-6">
            <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="text"
                placeholder="Search your decks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    );
}