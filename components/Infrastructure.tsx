import { Cloud, Cpu } from "lucide-react";

const aws = [
  "Amazon Rekognition for facial analysis and identity verification",
  "Amazon S3 for secure biometric and document storage",
  "Amazon RDS (PostgreSQL) as the attendance data store",
  "AWS Lambda for serverless alert orchestration",
  "Amazon Cognito for secure workforce authentication",
  "Amazon CloudFront for low-latency global delivery",
];

const nvidia = [
  "TensorRT to accelerate face recognition inference",
  "CUDA for high-throughput biometric processing",
  "DeepStream for multi-camera analytics at worksites",
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Technology &amp; Infrastructure</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Built on cloud and GPU infrastructure that scales
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Our platform uses cloud infrastructure for secure data storage, API
          hosting, AI model inference, real-time alerts, analytics, and user
          management — paired with GPU acceleration for the biometric workloads
          that can&apos;t tolerate latency.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="crypto-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-[#c6ff00]/10 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-[#c6ff00]" />
            </div>
            <div className="text-lg font-semibold text-white">How We Use AWS</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            We use AWS to host backend APIs, store user and product data
            securely, run AI workflows, manage authentication, deploy scalable
            databases, serve frontend assets, and monitor performance.
          </p>
          <ul className="flex flex-col gap-3">
            {aws.map((item) => (
              <li key={item} className="text-sm text-gray-400 flex gap-2">
                <span className="text-[#c6ff00] mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="crypto-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-[#c6ff00]/10 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#c6ff00]" />
            </div>
            <div className="text-lg font-semibold text-white">How We Use NVIDIA</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            We use NVIDIA technologies to accelerate AI model inference,
            optimize real-time facial recognition, and process multi-camera
            visual workloads as the platform scales across more sites.
          </p>
          <ul className="flex flex-col gap-3">
            {nvidia.map((item) => (
              <li key={item} className="text-sm text-gray-400 flex gap-2">
                <span className="text-[#c6ff00] mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
