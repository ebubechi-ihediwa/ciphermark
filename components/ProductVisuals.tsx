import { ScanFace, MapPin, AlertTriangle, Download, CheckCircle2 } from "lucide-react";

function DashboardMock() {
  const sites = [
    { name: "Lagos — Site A", status: "Verified", ok: true },
    { name: "Abuja — Site B", status: "Verified", ok: true },
    { name: "Port Harcourt — Site C", status: "1 flagged", ok: false },
  ];

  return (
    <div className="crypto-card p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="text-sm font-semibold text-white">Admin Security Dashboard</div>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#c6ff00] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c6ff00] animate-pulse" /> Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Active Sites", value: "12" },
          { label: "Verified Today", value: "486" },
          { label: "Flagged", value: "3" },
        ].map((tile) => (
          <div key={tile.label} className="bg-white/5 rounded-lg p-3">
            <div className="text-lg font-bold text-white">{tile.value}</div>
            <div className="text-[10px] text-gray-500">{tile.label}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {sites.map((site) => (
          <div
            key={site.name}
            className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 text-xs"
          >
            <span className="text-gray-300">{site.name}</span>
            <span className={site.ok ? "text-[#c6ff00]" : "text-red-400"}>{site.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckInMock() {
  return (
    <div className="crypto-card p-5 h-full flex flex-col items-center justify-center text-center">
      <div className="text-sm font-semibold text-white mb-5 self-start">Mobile Check-In</div>
      <div className="w-24 h-24 rounded-full border-2 border-[#c6ff00] flex items-center justify-center mb-4 relative">
        <ScanFace className="w-10 h-10 text-[#c6ff00]" />
        <span className="absolute inset-0 rounded-full border-2 border-[#c6ff00]/30 animate-ping" />
      </div>
      <div className="text-sm text-white font-medium mb-1">Verifying identity&hellip;</div>
      <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
        <MapPin className="w-3.5 h-3.5 text-[#c6ff00]" />
        Geofence confirmed — Lagos Site A
      </div>
    </div>
  );
}

function AlertMock() {
  return (
    <div className="crypto-card p-5 h-full">
      <div className="text-sm font-semibold text-white mb-5">Anomaly Alert</div>
      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3 mb-3">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-white">Duplicate face detected</div>
            <div className="text-xs text-gray-400">Same identity checked in at 3 sites</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-gray-500">
          <span>Port Harcourt — Site C</span>
          <span>09:14 WAT</span>
        </div>
      </div>
      <div className="mt-3 text-[11px] text-gray-500">
        Severity: <span className="text-red-400 font-medium">High</span> &middot; Routed to HR
        for review
      </div>
    </div>
  );
}

function PayrollMock() {
  const rows = [
    { name: "A. Chukwu", hours: "44.5", status: "Verified" },
    { name: "B. Yakubu", hours: "40.0", status: "Verified" },
    { name: "C. Mensah", hours: "38.5", status: "Verified" },
  ];

  return (
    <div className="crypto-card p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="text-sm font-semibold text-white">Payroll Export</div>
        <span className="flex items-center gap-1 text-[11px] text-[#c6ff00]">
          <Download className="w-3.5 h-3.5" /> .csv
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 text-xs"
          >
            <span className="text-gray-300">{row.name}</span>
            <span className="text-gray-500">{row.hours}h</span>
            <span className="flex items-center gap-1 text-[#c6ff00]">
              <CheckCircle2 className="w-3.5 h-3.5" /> {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductVisuals() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Inside The Platform</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          What CipherMark looks like in the field
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Product previews below reflect the current UI direction with sample
          data — not live customer records.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <DashboardMock />
        <CheckInMock />
        <AlertMock />
        <PayrollMock />
      </div>
    </section>
  );
}
