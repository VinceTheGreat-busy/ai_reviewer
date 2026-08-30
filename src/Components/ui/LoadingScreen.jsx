import { Brain } from "lucide-react";

export default function LoadingScreen() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="flex flex-col items-center">

                {/* Logo */}
                <div className="
                    w-14 h-14
                    rounded-2xl
                    bg-black
                    text-white
                    flex items-center justify-center
                    shadow-lg
                    animate-pulse
                ">
                    <Brain size={28} />
                </div>

                {/* App name */}
                <h1 className="
                    mt-5
                    text-xl
                    font-bold
                    tracking-tight
                    text-gray-900
                ">
                    Reviewer
                </h1>

                {/* Loading indicator */}
                <div className="mt-5 flex items-center gap-1.5">
                    <span className="
                        w-2 h-2
                        rounded-full
                        bg-gray-900
                        animate-bounce
                    " />

                    <span className="
                        w-2 h-2
                        rounded-full
                        bg-gray-900
                        animate-bounce
                        [animation-delay:150ms]
                    " />

                    <span className="
                        w-2 h-2
                        rounded-full
                        bg-gray-900
                        animate-bounce
                        [animation-delay:300ms]
                    " />
                </div>

                <p className="
                    mt-3
                    text-sm
                    text-gray-400
                ">
                    Checking your session...
                </p>

            </div>
        </div>
    );
}