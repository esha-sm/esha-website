import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionLayout } from "@/app/components/SectionLayout";

export const metadata: Metadata = {
  title: "Vision Board Workshop",
  description:
    "See the 2027 vision board I made, then make yours here.",
};

export default function VisionBoardWorkshopLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="lab-workshop-page">
      <SectionLayout active="lab" hashPrefix="/">
        <article className="about-reference-article lab-workshop-article">
          {children}
        </article>
      </SectionLayout>
    </div>
  );
}
