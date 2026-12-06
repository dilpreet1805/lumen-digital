import type { ComponentProps } from 'react';
import type { SeoOrFaviconTag, StructuredText } from 'react-datocms';

export type ResponsiveImage = {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string | null;
    title: string | null;
    base64: string | null;
    sizes: string;
};

export type DatoImage = { responsiveImage: ResponsiveImage } | null;

export type HeroBlock = {
    __typename: 'HeroRecord';
    id: string;
    heading: string;
    subheading: string;
    image: DatoImage;
};

export type FeatureGridBlock = {
    __typename: 'FeatureGridRecord';
    id: string;
    title: string;
    features: { id: string; title: string; description: string }[];
};

export type CtaBlock = {
    __typename: 'CtaRecord';
    id: string;
    text: string;
    buttonLabel: string;
    buttonLink: string;
}

export type BlogPostSummary = {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: DatoImage;
}

export type Section = HeroBlock | FeatureGridBlock | CtaBlock;

export type BlogPost = BlogPostSummary & {
  content: ComponentProps<typeof StructuredText>['data'];
  _seoMetaTags: SeoOrFaviconTag[];
};