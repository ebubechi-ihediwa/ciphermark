const columns = [
  {
    title: "What data the AI uses",
    items: [
      "Facial biometrics captured at check-in",
      "GPS coordinates and geofence boundaries",
      "Device fingerprints",
      "Historical clock-in patterns and payroll records",
    ],
  },
  {
    title: "What the AI detects and generates",
    items: [
      "Identity match confidence at sub-second speed",
      "Liveness detection to block spoofing (photos, video replay)",
      "Behavioral deviation from an employee's baseline pattern",
      "Automated payroll-ready attendance reports",
    ],
  },
  {
    title: "Models and techniques",
    items: [
      "FaceNet / ArcFace facial recognition embeddings",
      "Isolation forest anomaly detection on attendance patterns",
      "Geofencing and location-verification logic",
      "Behavioral baseline modeling per employee",
    ],
  },
];

export default function AITechnology() {
  return (
    <section id="ai-technology" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">AI Technology</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          A biometric intelligence engine, not a feature bolt-on
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Real-time facial recognition across large workforces requires
          low-latency GPU inference for sub-second identity verification at
          scale. This is the engine underneath every GhostGuard check-in.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {columns.map((col) => (
          <div key={col.title} className="crypto-card p-6">
            <div className="text-sm font-semibold text-white mb-4">{col.title}</div>
            <ul className="flex flex-col gap-3">
              {col.items.map((item) => (
                <li key={item} className="text-sm text-gray-400 leading-relaxed flex gap-2">
                  <span className="text-[#c6ff00] mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
