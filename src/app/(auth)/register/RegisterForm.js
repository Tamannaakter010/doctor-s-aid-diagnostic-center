
"use client";

// src/app/(auth)/register/RegisterForm.js

import Link from "next/link";
import { useActionState } from "react";
import { register } from "@/actions/auth";

const fields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
    autoComplete: "name",
    icon: "user",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email",
    required: true,
    autoComplete: "email",
    icon: "mail",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter your phone number",
    autoComplete: "tel",
    icon: "phone",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Minimum 8 characters",
    required: true,
    minLength: 8,
    autoComplete: "new-password",
    icon: "lock",
  },
];

function FieldIcon({ type }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg {...common}>
      {type === "user" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </>
      )}

      {type === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}

      {type === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92z" />
      )}

      {type === "lock" && (
        <>
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </>
      )}
    </svg>
  );
}

export default function RegisterForm() {
  const [state, action, pending] = useActionState(register, {});

  return (
    <div className="w-full max-w-md">

      <form
        action={action}
        className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white/95 p-7 shadow-xl shadow-gray-200/50 backdrop-blur-xl sm:p-9"
      >
        {/* Top gradient */}
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500" />

        {/* Header */}
        <div className="mb-7 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2v20M2 12h20" />
              <path d="M7 7h10v10H7z" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join us and take control of your healthcare journey.
          </p>
        </div>

        {/* Error */}
        {state.error && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {state.error}
          </div>
        )}

        {/* Form fields */}
        <div className="space-y-5">

          {fields.map(({ label, icon, ...props }) => (
            <div key={props.name}>

              <label
                htmlFor={props.name}
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                {label}
                {props.required && (
                  <span className="ml-1 text-red-500">*</span>
                )}
              </label>

              <div className="relative">

                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                  <FieldIcon type={icon} />
                </span>

                <input
                  id={props.name}
                  name={props.name}
                  defaultValue={state.values?.[props.name] || ""}
                  {...props}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />

              </div>
            </div>
          ))}

        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={pending}
          className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-teal-700 hover:to-cyan-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {pending ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="opacity-25"
                />
                <path
                  d="M4 12a8 8 0 0 1 8-8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </>
          )}
        </button>

        {/* Login link */}
        <div className="mt-7 border-t border-gray-100 pt-6 text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-teal-600 transition hover:text-teal-700 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>

      </form>

      <p className="mt-5 text-center text-xs text-gray-400">
        Secure Healthcare Registration · Your Health Matters
      </p>

    </div>
  );
}
