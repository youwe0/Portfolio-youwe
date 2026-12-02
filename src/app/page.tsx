import { AppShell } from "@/components/AppShell";
import { SimpleVersion } from "@/components/ui/SimpleVersion";
import { profile } from "@/data/profile";

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.pitch,
    email: profile.email,
    sameAs: [profile.linkedin, profile.github],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <AppShell>
        <SimpleVersion />
      </AppShell>
    </>
  );
}
