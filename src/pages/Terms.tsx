import { Link } from "react-router-dom";
import { FileText, Scale, ShieldCheck } from "lucide-react";

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "These Terms of Service (\"Terms\") govern your use of the VAYU Innovations website and related services. By accessing or using our site or services, you agree to these Terms.",
  },
  {
    title: "2. Scope of Services",
    content:
      "VAYU Innovations provides technology consulting and implementation services, including AI, cloud, data, and software engineering services. Service-specific details, deliverables, and timelines are defined in proposals, statements of work, or master service agreements.",
  },
  {
    title: "3. Professional Engagement & Client Responsibilities",
    content:
      "Clients agree to provide timely information, approvals, and access needed for delivery. Delays in client inputs may impact schedules and outcomes.",
  },
  {
    title: "4. Fees, Invoicing, and Payment",
    content:
      "Commercial terms are defined in the applicable agreement. Unless otherwise specified, invoices are payable within the agreed payment period. Late payments may result in suspension of services where legally permitted.",
  },
  {
    title: "5. Intellectual Property",
    content:
      "Each party retains ownership of its pre-existing intellectual property. Ownership or licensing of project deliverables is governed by the signed contract. Third-party tools, models, libraries, and services remain subject to their own licenses and terms.",
  },
  {
    title: "6. Confidentiality and NDA Commitment",
    content:
      "VAYU Innovations commits to confidentiality by default and, where required, executes Non-Disclosure Agreements (NDAs) to protect client confidential information. We bind ourselves contractually to maintain confidentiality, use information only for authorized purposes, and implement reasonable safeguards to prevent unauthorized access, use, or disclosure.",
  },
  {
    title: "7. Data Protection",
    content:
      "We handle personal data in accordance with applicable privacy laws and our Privacy Policy. Where required, we execute data protection terms, including data processing obligations and security commitments.",
  },
  {
    title: "8. Warranties and Disclaimers",
    content:
      "We perform services with reasonable skill and care. Except as expressly stated in a written agreement, services and materials are provided on an \"as is\" and \"as available\" basis, to the extent permitted by law.",
  },
  {
    title: "9. Limitation of Liability",
    content:
      "To the fullest extent permitted by law, neither party is liable for indirect, incidental, special, consequential, or punitive damages. Total liability is limited as specified in the governing contract.",
  },
  {
    title: "10. Indemnity",
    content:
      "Each party agrees to indemnify the other to the extent set out in the applicable contract for third-party claims arising from breach, misuse, or unlawful conduct.",
  },
  {
    title: "11. Termination",
    content:
      "Either party may terminate as described in the relevant agreement. Upon termination, each party will fulfill surviving obligations, including payment, confidentiality, and IP obligations.",
  },
  {
    title: "12. Governing Law and Dispute Resolution",
    content:
      "Unless otherwise specified in a signed agreement, governing law and dispute resolution mechanisms will be determined by the governing contract between the parties.",
  },
  {
    title: "13. Changes to Terms",
    content:
      "We may update these Terms from time to time. Updated Terms become effective on publication unless stated otherwise.",
  },
];

const Terms = () => {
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
              <FileText className="w-6 h-6 text-primary" />
              <span className="text-sm tracking-[0.25em] uppercase text-primary">Terms of Service</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Terms for <span className="text-gold-gradient">VAYU Innovations</span>
            </h1>
            <p className="text-foreground/70 leading-relaxed">
              Effective Date: March 19, 2026. These terms apply to website use and professional service engagements.
            </p>
          </header>

          <section className="space-y-7 mb-14">
            {termsSections.map((section) => (
              <article key={section.title} className="premium-card rounded-lg p-6 md:p-7">
                <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                <p className="text-foreground/70 leading-relaxed">{section.content}</p>
              </article>
            ))}
          </section>

          <section className="premium-card rounded-lg p-6 md:p-7">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold">Confidentiality Assurance</h2>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              On client request, VAYU Innovations executes mutual or one-way NDAs and follows strict confidentiality
              obligations throughout project lifecycle, including restricted access, need-to-know controls, and secure
              handling of all confidential materials.
            </p>
            <div className="gold-line w-full mt-7" />
            <p className="text-xs text-muted-foreground mt-5 leading-relaxed">
              <Scale className="inline-block w-3.5 h-3.5 mr-1.5" />
              This is an operational legal draft and should be reviewed by licensed counsel before publication.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Terms;
