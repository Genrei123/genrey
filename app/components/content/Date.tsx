export default function DateComponent({
  dateString,
}: {
  dateString: string | undefined;
}) {
  if (!dateString) return null;
  return (
    <time dateTime={dateString}>
      {new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(dateString))}
    </time>
  );
}
