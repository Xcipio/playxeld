import type { SiteLocale } from "../lib/locale";
import { memore } from "./memore";
import { memoReLaunchCopy, memoReLaunchScreenshots, memoReMetadata } from "./memoreLaunch";

type ProjectLocalization = {
  tagline: string;
  summary: string;
  highlights: readonly string[];
  screenshots: ReturnType<typeof memoReLaunchScreenshots>;
  links: readonly { url: string; label: string }[];
};

export type WhatsNewProject = {
  id: string;
  title: string;
  type: "app";
  status: "in-development" | "beta" | "released";
  platforms: string[];
  featured: boolean;
  iconSrc: string;
  localizations: Record<SiteLocale, ProjectLocalization>;
};

function memoReShowcase(locale: SiteLocale): ProjectLocalization {
  const metadata = memoReMetadata[locale];
  const copy = memoReLaunchCopy[locale];
  return {
    tagline: metadata.tagline,
    summary: metadata.description,
    highlights: copy.features.slice(0, 3).map(([, description]) => description),
    screenshots: memoReLaunchScreenshots(locale).slice(0, 4),
    links: [
      { url: metadata.appStoreUrl, label: copy.download },
      { url: metadata.path, label: copy.details },
    ],
  };
}

export const whatsNewProjects: WhatsNewProject[] = [
  {
    id: "memore",
    title: "MemoRe",
    type: "app",
    status: "released",
    platforms: ["iPhone"],
    featured: true,
    iconSrc: memore.iconSrc,
    localizations: {
      zh: memoReShowcase("zh"),
      en: memoReShowcase("en"),
      ja: memoReShowcase("ja"),
    },
  },
];
