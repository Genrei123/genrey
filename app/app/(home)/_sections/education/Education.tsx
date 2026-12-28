import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";
import type { AllCertificateQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";
import graduationPhoto from "@/public/images/education/graduation.png";
import programCommitteePhoto from "@/public/images/education/program-committee.png";
import EducationViewer, { type EducationEvidence } from "./EducationViewer";

function certificateEvidence(
  certificate: AllCertificateQueryResult[number] | undefined,
  details: Pick<EducationEvidence, "id" | "title" | "subtitle" | "date">,
): EducationEvidence | null {
  const image = certificate?.image?.asset
    ? certificate.image
    : certificate?.asset
      ? certificate
      : undefined;
  if (!image || !certificate) return null;
  const previewSrc = urlForImage(image)?.width(1200).quality(90).url();
  const fullSrc = urlForImage(image)?.width(1800).quality(90).url();
  if (!previewSrc || !fullSrc) return null;
  const caption = stegaClean(certificate.title || "Certificate");
  return {
    ...details,
    kind: "certificate",
    caption,
    alt: stegaClean(certificate.alt || caption),
    previewSrc,
    fullSrc,
  };
}

export default function Education({
  certificates,
}: {
  certificates: AllCertificateQueryResult;
}) {
  const researchAward = certificateEvidence(
    certificates.find((certificate) =>
      /itechtivity\s*2026/i.test(stegaClean(certificate.title || "")),
    ),
    {
      id: "rescon",
      title: "3rd Place Best Presenter",
      subtitle: "iTechtivity 2026 · Research Conference",
      date: "March 26–27, 2026",
    },
  );
  const gitGoing = certificateEvidence(
    certificates.find((certificate) =>
      /git\s*going/i.test(stegaClean(certificate.title || "")),
    ),
    {
      id: "gitgoing",
      title: "GitGoing speaker",
      subtitle: "GitGoing · GitHub Webinar",
      date: "September 25–26, 2024",
    },
  );
  const studentAmbassador = certificateEvidence(
    certificates.find((certificate) =>
      /\bmlsa\b|microsoft.*ambassador/i.test(
        stegaClean(certificate.title || ""),
      ),
    ),
    {
      id: "mlsa",
      title: "Microsoft Learn Student Ambassador",
      subtitle: "Microsoft Learn Student Ambassadors program",
    },
  );
  const evidence: EducationEvidence[] = [
    ...(researchAward ? [researchAward] : []),
    ...(studentAmbassador ? [studentAmbassador] : []),
    ...(gitGoing ? [gitGoing] : []),
    {
      id: "program-committee",
      kind: "photo",
      title: "Head of the Program Committee",
      subtitle: "Computer Science Council · University of Caloocan City",
      caption: "Program Committee Head",
      alt: "Genrey Cristobal featured as Program Committee Head of the Computer Science Council",
      previewSrc: programCommitteePhoto.src,
      fullSrc: programCommitteePhoto.src,
    },
    {
      id: "graduation",
      kind: "photo",
      title: "University of Caloocan City",
      subtitle: "BS Computer Science · Class of 2026 · Cum Laude",
      caption: "Graduation",
      alt: "Genrey receiving recognition at the University of Caloocan City graduation",
      previewSrc: graduationPhoto.src,
      fullSrc: graduationPhoto.src,
    },
  ];

  return (
    <section
      id="education"
      className="education-section"
      aria-labelledby="education-heading"
    >
      <div className="education-photo" aria-hidden="true">
        <Image
          src={graduationPhoto}
          alt=""
          fill
          sizes="(max-width: 650px) 100vw, (max-width: 1216px) calc(100vw - 48px), 1168px"
          className="education-photo-image"
          draggable={false}
          data-source="client"
          data-subject="University of Caloocan City graduation"
        />
      </div>
      <h2 id="education-heading">Education</h2>
      <EducationViewer evidence={evidence} />
    </section>
  );
}
