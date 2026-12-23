export function Topbar() {
  return (
    <div className="h-14 bg-surface border-b border-border-subtle flex items-center px-6 gap-4 shrink-0 relative z-10">
      <div className="text-[15px] font-semibold text-text-main">Dashboard</div>
      <div className="ml-auto flex items-center gap-2.5">
        <div className="bg-[#F0FDFA] text-[#0F766E] text-[11px] font-medium px-2 py-1 rounded-full flex items-center gap-1.5">
          <span className="w-[7px] h-[7px] rounded-full bg-success"></span>
          PostgreSQL
        </div>
      </div>
    </div>
  );
}
