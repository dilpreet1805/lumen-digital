import { draftMode } from "next/headers";
import { performRequest } from "@/lib/datocms";
import SectionRenderer from "@/components/SectionRenderer";
import type { Section } from "@/lib/types";

const Home_Query = `
  query HomePage {
    homePage {
      title
      sections {
        __typename
        ... on HeroRecord {
          id
          heading
          subheading
          image {
            responsiveImage(imgixParams: { w: 1920, auto: format }) {
               src srcSet width height alt title base64 sizes
            }
          }
        }
        ... on FeatureGridRecord {
          id
          title
          features { id title description }
        }
        ... on CtaRecord {
          id
          text
          buttonLabel
          buttonLink
        }
      }
    }
  }
`;

export default async function Home() {
  const { isEnabled } = await draftMode();
  const { homePage } = await performRequest<{ homePage: { title: string; sections: Section[] } }>(
    Home_Query,
    { includeDrafts: isEnabled }
  );

  return(
    <main className="-mt-[69px]">
      {homePage.sections.map((section) => (
        <SectionRenderer key={section.id} section={section} /> 
      ))}
    </main>
  );
}