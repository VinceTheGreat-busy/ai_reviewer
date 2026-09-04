import { useEffect, useState } from "react";
import { X } from "lucide-react";
import api from "../../Client/api";

export default function EditProfileModal({
    open,
    user,
    onClose,
    onUpdated,
}) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user) {
            setName(user.name || "");
        }
    }, [user, open]);

    if (!open) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Name is required.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await api.patch("/api/users/me", {
                name: name.trim(),
            });

            onUpdated(response.data);
            onClose();
        } catch (err) {
            console.error("Failed to update profile:", err);

            setError(
                err.response?.data?.detail ||
                "Failed to update profile."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">

                <div className="flex items-center justify-between p-5 border-b">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Edit Profile
                    </h2>

                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5">

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <label className="block text-sm font-medium text-gray-700">
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your name"
                    />

                    <div className="flex justify-end gap-3 mt-6">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}