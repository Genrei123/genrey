import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";

const icons: Record<string, string> = {
  ethereum: "ethereum.svg",
  postgresql: "postgres.svg",
  postgres: "postgres.svg",
  react: "react.svg",
  reactjs: "react.svg",
  vite: "vitejs.svg",
  vitejs: "vitejs.svg",
  express: "si-express.svg",
  expressjs: "si-express.svg",
  spring: "spring.svg",
  springboot: "spring.svg",
  mssql: "ui-database.svg",
  microsoftsqlserver: "ui-database.svg",
  microsoftsqlservermssql: "ui-database.svg",
  sqlserver: "ui-database.svg",
  aistorygeneration: "ui-network.svg",
  nextjs: "nextjs.svg",
  next: "nextjs.svg",
  sanity: "si-sanity.svg",
  sanityio: "si-sanity.svg",
  net: "dotnet.svg",
  dotnet: "dotnet.svg",
  commercetools: "ui-code-xml.svg",
  uipath: "uipath.svg",
  graphql: "graphql.svg",
  sitecore: "sitecore.svg",
  sitecorexmcloud: "sitecore.svg",
  tailwind: "tailwindcss.svg",
  tailwindcss: "tailwindcss.svg",
  electron: "electron.svg",
  mysql: "mysql.svg",
  supabase: "supabase.svg",
  n8n: "n8n.svg",
  hostinger: "hostinger.svg",
  azure: "azure.svg",
  microsoftazure: "azure.svg",
  kubernetes: "kubernetes.svg",
  k8s: "kubernetes.svg",
};

export default function TechnologyIcon({ technology }: { technology: string }) {
  const name = stegaClean(technology)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const file = icons[name] || "ui-code-xml.svg";
  const monochrome =
    file.startsWith("ui-") ||
    file === "si-sanity.svg" ||
    file === "si-express.svg";

  return (
    <span className="technology-icon-frame" aria-hidden="true">
      <Image
        src={`/icons/technologies/${file}`}
        alt=""
        width={22}
        height={22}
        className={`technology-icon${monochrome ? " technology-icon-monochrome" : ""}`}
      />
    </span>
  );
}
