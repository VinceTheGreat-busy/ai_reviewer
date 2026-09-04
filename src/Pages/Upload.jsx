import { useState } from "react";
import api from "../Client/api";

export default function Upload() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setMessage("");
    };

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);


        try {
            setUploading(true);
            setMessage("");

            const token = localStorage.getItem("auth_token");

            console.log("TOKEN:", token);
            console.log("FILE:", file);


            const response = await api.post(
                "/api/upload",
                formData,
            );

            setMessage(response.data.message);
        } catch (error) {
            console.error(error);
            setMessage(
                error.response?.data?.detail ||
                "Something went wrong while uploading."
            );
        } finally {
            setUploading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto max-w-3xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Upload Study Material
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Upload your notes or study material and let AI Reviewer
                        turn them into useful study content.
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                    {/* Dropzone */}
                    <label
                        htmlFor="file-upload"
                        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-16 transition hover:border-blue-500 hover:bg-blue-50"
                    >
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.8"
                                stroke="currentColor"
                                className="h-8 w-8 text-blue-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 16.5V3.75m0 0L7.5 8.25M12 3.75l4.5 4.5M5.25 15v2.25A2.25 2.25 0 007.5 19.5h9a2.25 2.25 0 002.25-2.25V15"
                                />
                            </svg>
                        </div>

                        <h2 className="text-lg font-semibold text-gray-800">
                            Upload your study material
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Click to browse your files
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                            PDF, DOCX, PPTX, TXT
                        </p>

                        <input
                            id="file-upload"
                            type="file"
                            accept=".pdf,.docx,.pptx,.txt"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </label>

                    {/* Selected File */}
                    {file && (
                        <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 p-4">

                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100">
                                    📄
                                </div>

                                <div>
                                    <p className="max-w-md truncate text-sm font-medium text-gray-800">
                                        {file.name}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setFile(null)}
                                className="text-sm font-medium text-red-500 hover:text-red-600"
                            >
                                Remove
                            </button>
                        </div>
                    )}

                    {/* Upload Button */}
                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                        {uploading ? "Uploading..." : "Upload Material"}
                    </button>

                    {/* Message */}
                    {message && (
                        <p className="mt-4 text-center text-sm text-gray-600">
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </main>
    );

}