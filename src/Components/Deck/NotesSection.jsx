import { FileText } from "lucide-react";

export default function NotesSection({ notes = [] }) {

    if (!notes.length) {
        return (
            <div className="bg-white border rounded-xl p-8 text-center">

                <FileText
                    size={40}
                    className="mx-auto text-gray-400 mb-3"
                />

                <h3 className="font-semibold text-gray-900">
                    No notes available
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                    This deck doesn't contain any notes yet.
                </p>

            </div>
        );
    }

    return (
        <div className="space-y-4">

            {notes.map((note, index) => (

                <div
                    key={index}
                    className="bg-white border rounded-xl p-5"
                >

                    <h3 className="font-semibold text-gray-900">
                        {note.title || `Note ${index + 1}`}
                    </h3>

                    <p className="text-gray-600 text-sm leading-6 mt-2 whitespace-pre-line">
                        {note.content || note.text || ""}
                    </p>

                </div>

            ))}

        </div>
    );
}