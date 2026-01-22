"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const Signup = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-sm bg-card rounded-2xl p-6 shadow-lg">

                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <div className="w-30 h-30 rounded-full bg-primary flex items-center justify-center">
                        <Image
                            src="/image.png"
                            alt="Janwani Logo"
                            width={110}
                            height={110}
                        />
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-xl font-semibold text-center mb-1">
                    Create Account
                </h1>
                <p className="text-sm text-muted-foreground text-center mb-6">
                    Sign up to get started
                </p>

                {/* Form */}
                <form className="space-y-3">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full h-11 px-3 rounded-lg border border-border
                         focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full h-11 px-3 pr-10 rounded-lg border border-border
                           focus:outline-none focus:ring-2 focus:ring-primary"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2
                           text-muted-foreground hover:text-primary"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff className="w-5 h-5" />
                                ) : (
                                    <Eye className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full h-11 rounded-lg bg-primary text-white
                       font-medium hover:opacity-90 transition"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Footer */}
                <p className="text-xs text-muted-foreground text-center mt-6">
                    Already have an account?{" "}
                    <button
                        onClick={() => router.push("/login")}
                        className="text-primary font-medium hover:underline"
                    >
                        Login
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Signup;
