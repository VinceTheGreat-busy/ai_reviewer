import DeckCard from "./DeckCard";

export default function DeckGrid({ decks }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {decks.map((deck) => (
                <DeckCard
                    key={deck.id}
                    deck={deck}
                />
            ))}
        </div>
    );
}