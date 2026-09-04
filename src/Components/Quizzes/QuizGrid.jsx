import QuizCard from "./QuizCard";

export default function QuizGrid({ decks }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {decks.map((deck) => (
                <QuizCard
                    key={deck.id}
                    deck={deck}
                />
            ))}
        </div>
    );
}