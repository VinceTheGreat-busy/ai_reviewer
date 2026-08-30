import { Brain } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* Branding */}
            <div className="
                hidden lg:flex
                lg:w-1/2
                bg-black
                text-white
                items-center
                justify-center
                p-12
            ">
                <div className="max-w-md">

                    <div className="flex items-center gap-3 mb-8">
                        <div className="
                            w-12 h-12
                            rounded-2xl
                            bg-white
                            text-black
                            flex items-center justify-center
                        ">
                            <Brain size={26} />
                        </div>

                        <h1 className="text-2xl font-bold">
                            Reviewer
                        </h1>
                    </div>

                    <h2 className="
                        text-5xl
                        font-bold
                        leading-tight
                        tracking-tight
                    ">
                        Study smarter.
                        <br />
                        Remember better.
                    </h2>

                    <p className="
                        mt-6
                        text-gray-400
                        text-lg
                        leading-relaxed
                    ">
                        Turn your study materials into
                        organized decks, quizzes, and
                        smarter review sessions.
                    </p>

                </div>
            </div>

            {/* Form */}
            <div className="
                w-full
                lg:w-1/2
                flex
                items-center
                justify-center
                p-6
                sm:p-10
            ">
                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <div className="
                        lg:hidden
                        flex
                        flex-col
                        items-center
                        mb-8
                    ">
                        <div className="
                            w-14 h-14
                            rounded-2xl
                            bg-black
                            text-white
                            flex items-center justify-center
                        ">
                            <Brain size={28} />
                        </div>

                        <h1 className="
                            mt-3
                            text-xl
                            font-bold
                        ">
                            Reviewer
                        </h1>
                    </div>

                    <Outlet />

                </div>
            </div>

        </div>
    );
}
