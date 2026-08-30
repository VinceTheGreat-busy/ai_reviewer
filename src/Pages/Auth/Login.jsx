import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../Context/AuthProvider";

export default function Login() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await login(email, password);
            // no navigate() here — the effect above handles it
        } catch (error) {
            setError(error.response?.data?.detail || "Invalid email or password.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>

            <div className="mb-8">
                <h2 className="
                    text-3xl
                    font-bold
                    tracking-tight
                    text-gray-900
                ">
                    Welcome back
                </h2>

                <p className="
                    mt-2
                    text-gray-500
                ">
                    Sign in to continue studying.
                </p>
            </div>

            {error && (
                <div className="
                    mb-5
                    rounded-xl
                    bg-red-50
                    border border-red-100
                    px-4 py-3
                    text-sm
                    text-red-600
                ">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                {/* Email */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="
                            w-full
                            h-12
                            rounded-xl
                            border border-gray-200
                            bg-white
                            px-4
                            text-sm
                            outline-none
                            transition
                            focus:border-black
                            focus:ring-2
                            focus:ring-black/10
                        "
                    />
                </div>

                {/* Password */}
                <div>
                    <div className="
                        flex
                        items-center
                        justify-between
                        mb-2
                    ">
                        <label className="
                            text-sm
                            font-medium
                            text-gray-700
                        ">
                            Password
                        </label>

                        <Link
                            to="/reset-password"
                            className="
                                text-sm
                                text-gray-500
                                hover:text-black
                            "
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <div className="relative">
                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="••••••••"
                            required
                            className="
                                w-full
                                h-12
                                rounded-xl
                                border border-gray-200
                                bg-white
                                px-4 pr-12
                                text-sm
                                outline-none
                                transition
                                focus:border-black
                                focus:ring-2
                                focus:ring-black/10
                            "
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                            className="
                                absolute
                                right-3
                                top-1/2
                                -translate-y-1/2
                                text-gray-400
                                hover:text-gray-700
                            "
                        >
                            {showPassword ? (
                                <EyeOff size={19} />
                            ) : (
                                <Eye size={19} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={submitting}
                    className="
                        w-full
                        h-12
                        rounded-xl
                        bg-black
                        text-white
                        font-medium
                        text-sm
                        transition
                        hover:bg-gray-800
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                    "
                >
                    {submitting
                        ? "Signing in..."
                        : "Sign In"}
                </button>

            </form>

            {/* Register */}
            <p className="
                mt-8
                text-center
                text-sm
                text-gray-500
            ">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="
                        font-semibold
                        text-black
                        hover:underline
                    "
                >
                    Create one
                </Link>
            </p>

        </div>
    );
}