"use client";

import { signIn } from "../../../lib/auth-client"; 
import { GithubIcon } from "lucide-react";
import { useState } from "react";

import Link from "next/link";

const LoginUI = () => {
  const [isLoading, setIsLoading] = useState(false);
 
  const handleGithubLogin = async () => {
    setIsLoading(true);
    try {
      await signIn.social({
        provider: "github",
      });
    } catch (error) {
      console.error("Login error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm">AI-powered Code Reviews</p>
          <p className="text-sm text-gray-400 mt-2">Login using one of the following providers:</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGithubLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all text-sm font-medium shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.185 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Continue with GitHub
          </button>

          <div className="pt-6 pb-4 border-t border-gray-200 dark:border-gray-700 text-center">
            <h1 className="text-gray-600 dark:text-gray-500 text-xl">
              Cut Code Review Time & Bugs in <span className="text-green-600 dark:hover:text-green-700 font-bold">Half</span>. Instantly.
            </h1>
            <p className="mt-4 text-justify">
              Supercharge your team to ship faster with the most advanced AI code reviews.
            </p>
          </div>
          <div className="text-center">
            Existing user? {" "}
            <Link
              href="/login"
              className="text-md text-green-600 dark:text-green-800  hover:text-green-700 dark:hover:text-gray-300"
            >
              Log In
            </Link> 
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginUI;
