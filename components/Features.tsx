import { ScanFace, UserX, MapPinned, AlertTriangle, FileSpreadsheet, LayoutDashboard } from "lucide-react";

const features = [
  {
    icon: ScanFace,
    title: "AI Facial Recognition Check-In",
    body: "Verifies identity in under 1 second with liveness detection to block photo and video spoofing.",
  },
  {
    icon: UserX,
    title: "Ghost Worker Detection",
    body: "Flags duplicate identities and irregular attendance patterns across sites and payroll cycles.",
  },
  {
    icon: MapPinned,
    title: "GPS Geofencing",
    body: "Ensures staff are physically on-site when clocking in, with configurable geofence radius per location.",
  },
  {
    icon: AlertTriangle,
    title: "Anomaly Alert Engine",
    body: "Detects payroll fraud patterns before processing, so HR can act before money moves.",
  },
  {
    icon: FileSpreadsheet,
    title: "Automated Payroll Reports",
    body: "Exports verified attendance data directly into payroll systems like Sage and QuickBooks.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Security Dashboard",
    body: "Real-time overview of all sites, staff, and active alerts in a single command center.",
  },
];

export default function Features() {
  return (
    <section id="product" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Product Features</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          More than attendance tracking
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map(({ icon: Icon, title, body }) => (
          <div key={title} className="crypto-card p-6">
            <div className="w-11 h-11 rounded-lg bg-[#c6ff00]/10 flex items-center justify-center mb-5">
              <Icon className="w-5 h-5 text-[#c6ff00]" />
            </div>
            <div className="text-base font-semibold text-white mb-2">{title}</div>
            <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
