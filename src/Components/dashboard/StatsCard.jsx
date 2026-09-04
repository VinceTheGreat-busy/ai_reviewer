export default function StatsCard({ title, value, icon: Icon }) {
    return (
        <div className="bg-white border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold text-gray-900 mt-2">
                        {value}
                    </h2>
                </div>

                {Icon && (
                    <div className="p-3 bg-gray-100 rounded-lg">
                        <Icon
                            size={24}
                            className="text-gray-700"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}