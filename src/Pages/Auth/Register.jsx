import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../Context/AuthProvider";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSubmitting(true);

        try {
            await register(name, email, password);
            navigate("/");
        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "Registration failed."
            );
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
                    Create an account
                </h2>

                <p className="
                    mt-2
                    text-gray-500
                ">
                    Start building your study decks.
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
                className="space-y-4"
            >

                {/* Name */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        placeholder="Your name"
                        required
                        className="
                            w-full
                            h-12
                            rounded-xl
                            border border-gray-200
                            px-4
                            text-sm
                            outline-none
                            focus:border-black
                            focus:ring-2
                            focus:ring-black/10
                        "
                    />
                </div>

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
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="you@example.com"
                        required
                        className="
                            w-full
                            h-12
                            rounded-xl
                            border border-gray-200
                            px-4
                            text-sm
                            outline-none
                            focus:border-black
                            focus:ring-2
                            focus:ring-black/10
                        "
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        Password
                    </label>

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
                                px-4 pr-12
                                text-sm
                                outline-none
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

                {/* Confirm password */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        Confirm password
                    </label>

                    <div className="relative">
                        <input
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(
                                    e.target.value
                                )
                            }
                            placeholder="••••••••"
                            required
                            className="
                                w-full
                                h-12
                                rounded-xl
                                border border-gray-200
                                px-4 pr-12
                                text-sm
                                outline-none
                                focus:border-black
                                focus:ring-2
                                focus:ring-black/10
                            "
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                            className="
                                absolute
                                right-3
                                top-1/2
                                -translate-y-1/2
                                text-gray-400
                            "
                        >
                            {showConfirmPassword ? (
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
                        mt-2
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
                        ? "Creating account..."
                        : "Create Account"}
                </button>

            </form>

            <p className="
                mt-8
                text-center
                text-sm
                text-gray-500
            ">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="
                        font-semibold
                        text-black
                        hover:underline
                    "
                >
                    Sign in
                </Link>
            </p>

        </div>
    );
}