import React, { useState } from "react";
import { Car, Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 px-4 py-10">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {/* Header */}
        <div className="px-7 pt-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
            <Car className="h-7 w-7" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            DriveSphere
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Login to manage bookings, cars, and schedules.
          </p>
        </div>

        {/* Form */}
        <div className="px-7 pb-8 pt-7">
          <div className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-white/90">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  defaultValue="admin@drivesphere.com"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 pl-10 pr-4 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-sky-400/60 focus:bg-white/15 focus:ring-4 focus:ring-sky-400/15"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-white/90">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
                  <Lock className="h-4 w-4" />
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  defaultValue="password"
                  placeholder="••••••••"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 pl-10 pr-12 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-sky-400/60 focus:bg-white/15 focus:ring-4 focus:ring-sky-400/15"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-white/75">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/20 bg-white/10 text-sky-500 focus:ring-sky-400/30"
                />
                Remember me
              </label>

              <Link to="#" className="text-sm text-sky-300 hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Divider */}
            <div className="relative py-2">
              <div className="h-px w-full bg-white/10" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900/60 px-3 py-1 text-xs text-white/60">
                Quick login
              </span>
            </div>

            {/* Primary buttons */}
            <div className="grid gap-3">
              <Link
                to="/subscriber-admin/dashboard"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-4 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-sky-400/20"
              >
                Login as Subscriber
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/super-admin/dashboard"
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/10"
              >
                Login as Super Admin
              </Link>

              {/* Optional: social button UI */}
              <button
                type="button"
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-white text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-white/20"
              >
                Continue with Google
              </button>
            </div>

            {/* Footer */}
            <p className="pt-2 text-center text-xs text-white/55">
              By continuing, you agree to our{" "}
              <Link to="#" className="text-white/75 hover:underline">
                Terms
              </Link>{" "}
              &{" "}
              <Link to="#" className="text-white/75 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
