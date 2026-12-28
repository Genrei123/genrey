import SectionHeading from "@/components/layout/SectionHeading";
import type {
  AllCertificateQueryResult,
  TestimoniesQueryResult,
} from "@/sanity.types";
import { CertificateViewer } from "../certificates/CertificateViewer";
import { SupportingDocuments } from "../testimonies/SupportingDocuments";
import Education from "../education/Education";

export default function ResumeDetails({
  certificates,
  testimonies,
}: {
  certificates: AllCertificateQueryResult;
  testimonies: TestimoniesQueryResult;
}) {
  return (
    <section id="credentials" className="resume-section credentials-section">
      <div className="site-container">
        <div className="resume-education">
          <Education certificates={certificates} />
        </div>
        <section id="certificates" className="credentials-block">
          <SectionHeading title="Certifications & recognition" />
          <CertificateViewer data={certificates} />
        </section>
        {!!testimonies?.items?.length && (
          <section id="testimonies" className="credentials-block">
            <SectionHeading
              title={testimonies.sectionTitle || "Letters & recommendations"}
            />
            <SupportingDocuments data={testimonies} />
          </section>
        )}
      </div>
    </section>
  );
}
