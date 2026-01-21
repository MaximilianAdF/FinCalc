export function AdUnit({ 
  format = "box", 
  label = "Advertisement" 
}: { 
  format?: "box" | "vertical" | "horizontal",
  label?: string 
}) {
  const dimensions = {
    box: "w-[300px] h-[250px]", // Medium Rectangle
    vertical: "w-[160px] h-[600px]", // Wide Skyscraper
    horizontal: "w-full max-w-[728px] h-[90px]", // Leaderboard
  };

  return (
    <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 flex flex-col items-center justify-center not-prose">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 self-start w-full text-center lg:text-left">
        {label}
      </h3>
      <div className={`bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded flex items-center justify-center text-slate-300 relative overflow-hidden group ${dimensions[format]}`}>
          <span className="text-xs font-medium opacity-50 z-10">Ad Space</span>
          {/* Subtle animated pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] group-hover:opacity-[0.06] transition-opacity" />
      </div>
    </div>
  );
}
