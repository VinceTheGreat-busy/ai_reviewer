import { Mail, User } from "lucide-react";

export default function ProfileInfo({ user }) {
    return (
        <div className="bg-white border rounded-xl p-6 mt-6">

            <h2 className="text-lg font-semibold text-gray-900">
                Account Information
            </h2>

            <div className="mt-5 space-y-5">

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <User size={19} className="text-gray-600" />
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Full Name
                        </p>

                        <p className="text-sm font-medium text-gray-900">
                            {user?.name || "Not provided"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Mail size={19} className="text-gray-600" />
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Email Address
                        </p>

                        <p className="text-sm font-medium text-gray-900">
                            {user?.email || "Not provided"}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}