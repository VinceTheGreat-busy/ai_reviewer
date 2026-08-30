import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, CheckCircle2 } from "lucide-react";

import api from "../../Client/api";

export default function ResetPassword() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Allows /reset-password?email=user@example.com
    const emailFromUrl = searchParams.get("email") || "";

    const [email, setEmail] = useState(emailFromUrl);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess(false);

        // Check passwords
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // Basic password validation
        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        setSubmitting(true);

        try {
            await api.post("/auth/reset-password", {
                email,
                new_password: password,
            });

            setSuccess(true);

            // Redirect after a short delay
            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "Unable to reset your password."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Success screen
    if (success) {
        return (
            <div className="text-center">

                <div className="
                    mx-auto
                    w-14 h-14
                    rounded-2xl
                    bg-green-100
                    text-green-600
                    flex items-center justify-center
                ">
                    <CheckCircle2 size={30} />
                </div>

                <h2 className="
                    mt-6
                    text-3xl
                    font-bold
                    tracking-tight
                    text-gray-900
                ">
                    Password reset
                </h2>

                <p className="
                    mt-2
                    text-gray-500
                    leading-relaxed
                ">
                    Your password has been changed successfully.
                </p>

                <p className="
                    mt-4
                    text-sm
                    text-gray-400
                ">
                    Redirecting you to login...
                </p>

            </div>
        );
    }

    return (
        <div>

            {/* Header */}
            <div className="mb-8">

                <div className="
                    w-12 h-12
                    rounded-xl
                    bg-black
                    text-white
                    flex items-center justify-center
                    mb-5
                ">
                    <LockKeyhole size={23} />
                </div>

                <h2 className="
                    text-3xl
                    font-bold
                    tracking-tight
                    text-gray-900
                ">
                    Reset your password
                </h2>

                <p className="
                    mt-2
                    text-gray-500
                    leading-relaxed
                ">
                    Enter your email and choose a new password.
                </p>

            </div>

            {/* Error */}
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

            {/* Form */}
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

                {/* New Password */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        New password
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
                            minLength={8}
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

                    <p className="
                        mt-2
                        text-xs
                        text-gray-400
                    ">
                        Must be at least 8 characters.
                    </p>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="
                        block
                        text-sm
                        font-medium
                        text-gray-700
                        mb-2
                    ">
                        Confirm new password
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
                            minLength={8}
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
                                hover:text-gray-700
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
                        ? "Resetting password..."
                        : "Reset Password"}
                </button>

            </form>

            {/* Back to login */}
            <p className="
                mt-8
                text-center
                text-sm
                text-gray-500
            ">
                Remember your password?{" "}
                <Link
                    to="/login"
                    className="
                        font-semibold
                        text-black
                        hover:underline
                    "
                >
                    Back to login
                </Link>
            </p>

        </div>
    );
}