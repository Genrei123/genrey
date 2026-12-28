import SiteHeader from "./SiteHeader";

export default function EntryHeader({
  backHref,
  backLabel,
}: {
  title?: string;
  backHref: string;
  backLabel: string;
}) {
  return <SiteHeader backHref={backHref} backLabel={backLabel} />;
}
