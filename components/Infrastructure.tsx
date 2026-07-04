import { Cloud, Cpu } from "lucide-react";

const aws = [
  "Amazon RDS for encrypted conversation and account data",
  "AWS Lambda for real-time response orchestration",
  "Amazon Cognito for secure patient authentication",
  "AWS KMS for encryption key management",
  "Amazon CloudWatch for uptime and safety-alert monitoring",
];

const nvidia = [
  "GPU-accelerated inference to keep response times low during a health conversation",
  "NVIDIA Triton Inference Server for serving our fine-tuned language models at scale",
  "TensorRT optimization to reduce latency without compromising response quality",
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 rounded-3xl">
      <div className="mb-16 max-w-3xl text-center mx-auto pt-4">
        <span className="no-label mb-4">Technology &amp; Infrastructure</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Built on infrastructure that takes health data seriously
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed">
          A conversation about your symptoms deserves the same infrastructure
          rigor as your medical records — encrypted, access-controlled, and
          monitored end to end.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5 pb-4">
        <div className="no-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-teal-50 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-teal-600" />
            </div>
            <div className="text-lg font-semibold text-slate-900">How We Use AWS</div>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            We use AWS to store conversation data securely, manage
            authentication, orchestrate real-time responses, and monitor the
            platform around the clock.
          </p>
          <ul className="flex flex-col gap-3">
            {aws.map((item) => (
              <li key={item} className="text-sm text-slate-500 flex gap-2">
                <span className="text-teal-600 mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="no-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-orange-50 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-lg font-semibold text-slate-900">How We Use NVIDIA</div>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            When someone is worried about a symptom at 2am, response time
            matters — GPU-accelerated inference is what keeps the
            conversation feeling immediate.
          </p>
          <ul className="flex flex-col gap-3">
            {nvidia.map((item) => (
              <li key={item} className="text-sm text-slate-500 flex gap-2">
                <span className="text-orange-500 mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
