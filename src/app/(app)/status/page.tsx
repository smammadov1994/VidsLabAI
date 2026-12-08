import { pageMetadata } from "@/lib/site-metadata";
import { AppFrame } from "@/components/app-shell/app-frame";
import { PageStylesheet } from "@/components/app-shell/page-stylesheet";
import { statusRows } from "@/components/status/status-data";
import { StatusView } from "@/components/status/status-view";

export const metadata = pageMetadata({
  title: "Status · VidsLab API",
  description: "Live status of every model on the VidsLab API.",
  path: "/status",
  ogTitle: "VidsLab: Status",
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
