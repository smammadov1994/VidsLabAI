import { pageMetadata } from "@/lib/site-metadata";
import { AppFrame } from "@/components/app-shell/app-frame";
import { SystemsView } from "@/components/systems/systems-view";

export const metadata = pageMetadata({
  title: "AI Video Systems · VidsLab API",
  description: "Custom systems made by the VidsLab AI team. A system makes a whole video for you, start to finish.",
  path: "/systems",
  ogTitle: "VidsLab: AI Video Systems",
});

// systems.css is already in the (systems) root layout's stylesheet set, where the live page links it.
export default function SystemsPage() {
  return (
    <AppFrame nav="systems" serverPage="/vidslab-api/systems">
      <SystemsView />
    </AppFrame>
  );
}
