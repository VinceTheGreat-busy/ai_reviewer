import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Client/api";

export default function Upload() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleUpload = async () => {
        if (!file) {
            setMessage("Please select a file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);
        setProgress(0);
        setMessage("");

        try {
            const response = await api.post("/upload/", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },

                onUploadProgress: (progressEvent) => {
                    if (progressEvent.total) {
                        const percent = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );

                        setProgress(percent);
                    }
                },
            });

            setProgress(100);
            setMessage("Upload completed successfully!");

            console.log(response.data);

            navigate("/decks");

        } catch (error) {
            console.error("Upload failed:", error);
            setMessage(
                error.response?.data?.detail || "Upload failed."
            );
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">

            <h1 className="text-2xl font-bold text-gray-900">
                Upload Study Material
            </h1>

            <p className="text-sm text-gray-500 mt-1">
                Upload a PDF, DOCX, or PPTX file.
            </p>

            {/* File input */}
            <div className="mt-6">
                <input
                    type="file"
                    accept=".pdf,.docx,.pptx"
                    onChange={(e) => setFile(e.target.files[0])}
                    disabled={uploading}
                    className="w-full border border-gray-200 rounded-lg p-3"
                />
            </div>

            {/* Progress */}
            {uploading && (
                <div className="mt-5">

                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">
                            Uploading...
                        </span>

                        <span className="font-medium text-blue-600">
                            {progress}%
                        </span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 rounded-full transition-all duration-200"
                            style={{
                                width: `${progress}%`,
                            }}
                        />
                    </div>

                </div>
            )}

            {/* Button */}
            <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className="w-full mt-5 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {uploading ? `Uploading ${progress}%...` : "Upload File"}
            </button>

            {/* Message */}
            {message && (
                <p className="mt-4 text-sm text-gray-600">
                    {message}
                </p>
            )}

        </div>
    );
}