import { Link } from "react-router-dom";
import { ShieldCheck, Globe2, Database, Lock } from "lucide-react";

const policySections = [
  {
    title: "1. Who We Are",
    content:
      "VAYU Innovations (\"VAYU\", \"we\", \"our\", \"us\") designs and delivers technology, AI, and data solutions for businesses. This Privacy Policy explains how we collect, use, disclose, and protect personal data when you visit our website, engage with our services, or communicate with us.",
  },
  {
    title: "2. Data We Collect",
    content:
      "We may collect identity and contact information (such as name, email, company, phone), professional information, communication records, technical and device data (IP address, browser, cookies, usage analytics), and any information you choose to provide through forms, email, or meetings.",
  },
  {
    title: "3. Why We Use Your Data",
    content:
      "We process data to respond to inquiries, provide and improve services, secure our systems, manage contracts and billing, send relevant business updates, comply with legal obligations, and prevent fraud or misuse.",
  },
  {
    title: "4. Legal Bases (EU/EEA/UK)",
    content:
      "Where GDPR or similar laws apply, we process personal data under one or more legal bases: consent, contractual necessity, legal obligation, legitimate interests, or protection of vital interests.",
  },
  {
    title: "5. Data Sharing",
    content:
      "We may share information with trusted service providers (cloud hosting, analytics, CRM, communication tools), professional advisors, and authorities when required by law. We do not sell personal data for monetary consideration.",
  },
  {
    title: "6. International Data Transfers",
    content:
      "If data is transferred across borders, we apply appropriate safeguards such as contractual protections, access controls, and security standards aligned to applicable regulations.",
  },
  {
    title: "7. Retention",
    content:
      "We retain personal data only as long as necessary for business and legal purposes, then securely delete, anonymize, or archive it in accordance with applicable law.",
  },
  {
    title: "8. Security",
    content:
      "We maintain administrative, technical, and organizational safeguards including role-based access controls, encryption in transit, and monitoring practices to protect personal data.",
  },
  {
    title: "9. Cookies & Tracking",
    content:
      "We use cookies and similar technologies for essential site functionality, analytics, and performance. You can manage browser cookie preferences at any time.",
  },
  {
    title: "10. Children",
    content:
      "Our website and services are not directed to children. We do not knowingly collect personal data from children where prohibited by law.",
  },
];

const regionalRights = [
  {
    title: "India (Digital Personal Data Protection Act, 2023)",
    points: [
      "Right to access information about personal data being processed.",
      "Right to correction, completion, and erasure (subject to legal exceptions).",
      "Right to grievance redressal and right to nominate another person to exercise rights in certain cases.",
      "Right to withdraw consent where consent is the basis of processing.",
    ],
  },
  {
    title: "European Union / EEA / UK (GDPR)",
    points: [
      "Right of access, rectification, erasure, restriction, and objection.",
      "Right to data portability.",
      "Right to withdraw consent at any time (where consent applies).",
      "Right to lodge a complaint with a supervisory authority.",
    ],
  },
  {
    title: "United States (State Privacy Laws, including CCPA/CPRA where applicable)",
    points: [
      "Right to know categories/specific pieces of personal information collected and disclosed.",
      "Right to deletion and correction (subject to exceptions).",
      "Right to opt out of certain sharing/targeted advertising where applicable.",
      "Right to non-discrimination for exercising privacy rights.",
    ],
  },
];

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container-premium py-20 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <Link to="/" className="text-sm text-primary hover:text-primary/80 transition-colors">
              ← Back to Home
            </Link>
          </div>

          <header className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span className="text-sm tracking-[0.25em] uppercase text-primary">Privacy Policy</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Privacy at <span className="text-gold-gradient">VAYU Innovations</span>
            </h1>
            <p className="text-foreground/70 leading-relaxed">
              Effective Date: March 19, 2026. This policy is drafted for operations and clients across India,
              the European Union, and the United States.
            </p>
          </header>

          <section className="space-y-7 mb-14">
            {policySections.map((section) => (
              <article key={section.title} className="premium-card rounded-lg p-6 md:p-7">
                <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                <p className="text-foreground/70 leading-relaxed">{section.content}</p>
              </article>
            ))}
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <Globe2 className="w-5 h-5 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">Regional Rights</h2>
            </div>
            <div className="space-y-5">
              {regionalRights.map((region) => (
                <article key={region.title} className="premium-card rounded-lg p-6 md:p-7">
                  <h3 className="text-lg md:text-xl font-semibold mb-3">{region.title}</h3>
                  <ul className="space-y-2 text-foreground/70">
                    {region.points.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="premium-card rounded-lg p-6 md:p-7">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold">How to Contact Us</h2>
            </div>
            <p className="text-foreground/70 leading-relaxed mb-5">
              To exercise your privacy rights or ask questions about this policy, contact us at:
            </p>
            <div className="grid gap-3 text-foreground/80">
              <p>
                Email: <span className="text-primary">privacy@vayuinnovations.com</span>
              </p>
              <p>
                Subject line: <span className="text-foreground">Privacy Request</span>
              </p>
            </div>
            <div className="gold-line w-full mt-7" />
            <p className="text-xs text-muted-foreground mt-5 leading-relaxed">
              <Lock className="inline-block w-3.5 h-3.5 mr-1.5" />
              This policy is an operational draft and should be reviewed by legal counsel before formal publication.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Privacy;
