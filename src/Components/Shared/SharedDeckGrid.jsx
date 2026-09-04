import SharedDeckCard from "./SharedDeckCard";

export default function SharedDeckGrid({ shares }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">

            {shares.map((share) => (
                <SharedDeckCard
                    key={share.id}
                    share={share}
                />
            ))}

        </div>
    );
}