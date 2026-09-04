import {
    FileText,
    Lightbulb,
    Languages,
    Brain
} from "lucide-react";

const tabs = [
    {
        id: "notes",
        label: "Notes",
        icon: FileText
    },
    {
        id: "key_points",
        label: "Key Points",
        icon: Lightbulb
    },
    {
        id: "important_words",
        label: "Important Words",
        icon: Languages
    },
    {
        id: "quiz",
        label: "Quiz",
        icon: Brain
    }
];

export default function DeckTabs({ activeTab, setActiveTab }) {
    return (
        <div className="border-b mb-6 overflow-x-auto">

            <div className="flex gap-6 min-w-max">

                {tabs.map((tab) => {

                    const Icon = tab.icon;

                    const active = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition
                                ${active
                                    ? "text-blue-600 border-blue-600"
                                    : "text-gray-500 border-transparent hover:text-gray-900"
                                }
                            `}
                        >
                            <Icon size={17} />

                            {tab.label}
                        </button>
                    );

                })}

            </div>

        </div>
    );
}