import { pageMetadata } from "@/lib/site-metadata";
import { AppFrame } from "@/components/app-shell/app-frame";
import { PageStylesheet } from "@/components/app-shell/page-stylesheet";
import { statusRows } from "@/components/status/status-data";
import { StatusView } from "@/components/status/status-view";

export const metadata = pageMetadata({
  title: "Status · VidLab API",
  description: "Live status of every model on the VidLab API.",
  path: "/status",
  ogTitle: "VidLab: Status",
});

export default function StatusPage() {
  return (
    <>
      <PageStylesheet href="/api-platform/pages/status.css" />
      <AppFrame nav="status">
        <StatusView rows={statusRows()} />
      </AppFrame>
    </>
  );
}
