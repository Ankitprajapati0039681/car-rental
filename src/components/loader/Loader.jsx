import React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function FullPageLoader({
  show = true,
  title = "Loading...",
  subtitle = "Please wait a moment",
}) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#0b1220] p-6 text-white shadow-2xl">
        <div className="flex items-center gap-4">
          <Spinner className="h-10 w-10" />
          <div>
            <div className="text-lg font-semibold">{title}</div>
            <div className="mt-1 text-sm text-white/60">{subtitle}</div>
          </div>
        </div>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[loaderbar_1.2s_ease-in-out_infinite] rounded-full bg-sky-500" />
        </div>

        {/* keyframes via tailwind arbitrary animation above */}
        <style>{`
          @keyframes loaderbar {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(60%); }
            100% { transform: translateX(220%); }
          }
        `}</style>
      </div>
    </div>
  );
}

function Spinner({ className }) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute inset-0 rounded-full border-2 border-white/10" />
      <div className="absolute inset-0 animate-spin rounded-full border-2 border-sky-500 border-t-transparent" />
      <div className="absolute inset-0 m-[6px] rounded-full border border-white/10" />
    </div>
  );
}
