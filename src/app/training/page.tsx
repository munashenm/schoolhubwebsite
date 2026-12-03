import type { Metadata } from "next";
import { JsonLd, PageHero } from "@/components/ui/PagePrimitives";
import { Container, Section } from "@/components/ui/Section";
import { defaultDescriptions, pageMeta } from "@/lib/pages";
import { breadcrumbJsonLd } from "@/lib/seo";
import { trainingPlaylist, trainingVideoUrl, trainingVideos } from "@/lib/training";

export const metadata: Metadata = pageMeta(
  "Training & Resources",
  defaultDescriptions.trainingResources,
  "/training",
);

export default function TrainingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Training & Resources", path: "/training" },
        ])}
      />
      <PageHero
        eyebrow="Training & Resources"
        title="Watch SchoolHub by role"
        description={trainingPlaylist.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Training & Resources" },
        ]}
      />
      <Section>
        <Container className="max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-border bg-ink">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={trainingPlaylist.embedUrl}
                title={trainingPlaylist.title}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            The playlist plays from YouTube in privacy-enhanced mode. If the player does not load,{" "}
            <a
              href={trainingPlaylist.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline-offset-2 hover:underline"
            >
              open {trainingPlaylist.title} on YouTube
            </a>
            .
          </p>
          <ul className="mt-8 divide-y divide-border rounded-xl border border-border bg-surface">
            {trainingVideos.map((video, index) => (
              <li key={video.id} className="px-4 py-4 sm:px-5">
                <a
                  href={trainingVideoUrl(video.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Video {index + 1}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-ink">{video.title}</h2>
                  <p className="mt-1 text-sm text-muted">{video.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
