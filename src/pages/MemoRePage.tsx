import { useEffect } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SiteTopbar from "../components/SiteTopbar";
import { memore, memoreEnglish, type MemoReScreenshot } from "../data/memore";
import { memoreStories } from "../data/memoreStories";
import { memoreStoriesEnglish } from "../data/memoreStories.en";
import { memoreJapanese, memoreStoriesJapanese } from "../data/memore.ja";
import {
  memoReLaunchCopy, memoReLaunchScreenshots,
  memoReMetadata, memoReSiteOrigin, memoReSocialImage, type MemoReLocale,
} from "../data/memoreLaunch";
import { useTheme } from "../hooks/useTheme";

type MemoRePageProps = {
  locale?: MemoReLocale;
};

const pageCopy = {
  zh: {
    storiesTitle: "功能从一段经历开始",
    storiesIntro: "这里记录 MemoRe 的功能，也记录它们为什么会出现。",
    readStory: "阅读故事",
    originTitle: "从一副花札开始的记忆",
    originNote: "MemoRe 的起点，是我和外婆的一段回忆。",
    moreScreenshots: "更多功能截图（英文界面）",
    support: "使用支持", privacy: "隐私政策",
  },
  en: {
    storiesTitle: "The stories behind MemoRe",
    storiesIntro: "I write about the experiences that found their way into the app.",
    readStory: "Read the story",
    originTitle: "A memory that began with hanafuda",
    originNote: "MemoRe began with a memory of my grandmother.",
    moreScreenshots: "More screenshots",
    support: "Support", privacy: "Privacy policy",
  },
  ja: {
    storiesTitle: "一つの経験から、機能が生まれる",
    storiesIntro: "MemoRe の機能が生まれたきっかけを綴っています。記事の本文は英語です。",
    readStory: "ストーリーを読む",
    originTitle: "一組の花札から始まった記憶",
    originNote: "MemoRe の始まりは、祖母との思い出でした。",
    moreScreenshots: "その他の機能画面（英語版）",
    support: "サポート", privacy: "プライバシーポリシー",
  },
  "zh-hant": {
    storiesTitle: "功能從一段經歷開始",
    storiesIntro: "這裡記下 MemoRe 的功能是怎麼誕生的。文章以簡體中文呈現。",
    readStory: "閱讀故事",
    originTitle: "從一副花札開始的回憶",
    originNote: "MemoRe 的起點，是我和外婆的一段回憶。",
    moreScreenshots: "更多功能截圖（英文介面）",
    support: "使用支援（簡體中文）", privacy: "隱私權政策（簡體中文）",
  },
} as const;

const excludedLaunchGalleryFiles: Record<MemoReLocale, readonly string[]> = {
  zh: ["memories", "storybook"],
  en: ["memories", "taste", "color-gallery", "memory-space", "memories-light"],
  ja: [],
  "zh-hant": ["memories", "storybook"],
};

const traditionalOriginStory = [
  "做這個 App 的契機，是我想起了外婆。外婆很安靜，常常一個人待在家裡，少有交際，也沒什麼消遣。我每隔一兩年回國看她，她總會跟我聊起一些平時不會說的心裡話。",
  "有一年，我從日本帶了花札和劍玉送給她。她玩得像個孩子一樣開心，我便教她玩花札。要記的圖案和規則不少，外婆當時已經八十歲了，還是很努力地學，因為她想和我一起玩。我很久沒見她那麼高興。外婆過世多年，每次看到花札，我還是會想起她。",
  "一件物品會讓人想起某個人，許多件物品也能喚回許多人的身影。想起來的還有當時沒說出口的感受。這些經歷、人物與感受串在一起，成了自己的過去。它們安靜地影響現在，也讓我們帶著一些溫暖，繼續往前走。",
  "MemoRe 是我對記錄回憶的一次嘗試。我用它記下有趣的片段、忘不了的體驗，以及值得留念的日常。有時候重新打開一段回憶，我又能感受那個時刻，想起曾經在生活裡留下足跡的人。",
];

const traditionalScreenshotLabels = [
  "重新遇見一段回憶", "沿著線索找回一段回憶", "在圓形照片中瀏覽回憶", "在照片之間尋找線索",
  "按類型整理回憶", "從主題找到回憶的連結", "沿著時間重溫回憶", "從顏色找回一段回憶",
  "為回憶取個名字", "用適合當下的方式記錄", "讓回憶寫成自己的物語", "沿著時間閱讀自己的物語",
  "再次走進當時的片刻", "留住照片背後的故事", "留下細節，續寫後來的故事", "在不同空間重新遇見回憶",
  "收藏那些留在心裡的作品", "探索回憶裡的顏色", "從名稱和細節認識一種顏色", "用聲音留下一段氛圍",
];

const traditionalScreenshots = memore.screenshots.map((screenshot, index) => ({
  ...screenshot,
  label: traditionalScreenshotLabels[index],
  alt: `MemoRe 畫面，${traditionalScreenshotLabels[index]}（英文介面）`,
}));

const featureScreenshots = {
  zh: memore.screenshots,
  en: memoreEnglish.screenshots,
  ja: memoreJapanese.screenshots,
  "zh-hant": traditionalScreenshots,
} satisfies Record<MemoReLocale, readonly MemoReScreenshot[]>;

function ScreenshotGallery({
  id,
  title,
  screenshots,
  openScreenshot,
}: {
  id: string;
  title: string;
  screenshots: readonly MemoReScreenshot[];
  openScreenshot: (label: string) => string;
}) {
  return (
    <section id={id} className="section memore-gallery-section memore-launch-gallery" aria-labelledby={`${id}-title`}>
      <div className="section-header">
        <h2 id={`${id}-title`} className="section-title">{title}</h2>
      </div>

      <div className="memore-gallery-grid">
        {screenshots.map(({ src, label, alt, width, height }) => (
          <figure key={src} className="memore-gallery-item">
            <a href={src} target="_blank" rel="noreferrer" aria-label={openScreenshot(label)}>
              <img src={src} alt={alt} width={width} height={height} loading="lazy" />
            </a>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function MemoRePage({ locale = "zh" }: MemoRePageProps) {
  const { theme, toggleTheme } = useTheme();
  const siteLocale = locale === "zh-hant" ? "zh" : locale;
  const copy = pageCopy[locale];
  const launch = memoReLaunchCopy[locale];
  const metadata = memoReMetadata[locale];
  const launchScreenshots = memoReLaunchScreenshots(locale).map((screenshot) => ({
    ...screenshot,
    alt: screenshot.label,
  }));
  const heroScreenshots = [launchScreenshots[0], launchScreenshots[1], launchScreenshots[3]];
  const galleryScreenshots = launchScreenshots.filter(
    ({ src }) => !excludedLaunchGalleryFiles[locale].some((file) => src.endsWith(`/${file}.webp`)),
  );
  const stories = siteLocale === "ja" ? memoreStoriesJapanese : siteLocale === "en" ? memoreStoriesEnglish : memoreStories;
  const originStory = locale === "zh-hant" ? traditionalOriginStory
    : siteLocale === "ja" ? memoreJapanese.originStory
    : siteLocale === "en" ? memoreEnglish.originStory
    : memore.originStory;
  const siteMemoRePath = memoReMetadata[siteLocale].path;
  const canonicalUrl = `${memoReSiteOrigin}${metadata.path}`;
  const pageTitle = `${metadata.name}｜${metadata.tagline}`;

  useEffect(() => {
    const previousTitle = document.title;
    const metadataUpdates = [
      ["meta[name='description']", "content", metadata.description],
      ["meta[property='og:type']", "content", "website"],
      ["meta[property='og:locale']", "content", metadata.storeLocale],
      ["meta[property='og:title']", "content", pageTitle],
      ["meta[property='og:description']", "content", metadata.description],
      ["meta[property='og:image']", "content", memoReSocialImage],
      ["meta[property='og:url']", "content", canonicalUrl],
      ["meta[name='twitter:card']", "content", "summary"],
      ["meta[name='twitter:title']", "content", pageTitle],
      ["meta[name='twitter:description']", "content", metadata.description],
      ["meta[name='twitter:image']", "content", memoReSocialImage],
    ] as const;
    const previousMetadata = metadataUpdates.map(([selector, attribute]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      return {
        element,
        attribute,
        value: element ? element.getAttribute(attribute) : null,
      };
    });
    let canonical = document.querySelector<HTMLLinkElement>(
      "link[rel='canonical']",
    );
    const previousCanonical = canonical?.href;
    const createdCanonical = !canonical;

    document.title = pageTitle;
    metadataUpdates.forEach(([selector, attribute, value]) => {
      document
        .querySelector<HTMLMetaElement>(selector)
        ?.setAttribute(attribute, value);
    });

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    return () => {
      document.title = previousTitle;
      previousMetadata.forEach(({ element, attribute, value }) => {
        if (!element) {
          return;
        }
        if (value === null) {
          element.removeAttribute(attribute);
        } else {
          element.setAttribute(attribute, value);
        }
      });
      if (createdCanonical) {
        canonical?.remove();
      } else if (canonical && previousCanonical) {
        canonical.href = previousCanonical;
      }
    };
  }, [canonicalUrl, metadata, pageTitle]);

  return (
    <div className={`page memore-page${locale === "en" ? " memore-page-english" : ""}`}>
      <header className="hero memore-site-hero">
        <SiteTopbar locale={siteLocale} theme={theme} onThemeToggle={toggleTheme} memoReLocale={locale} />
      </header>

      <main>
        <section className="section memore-hero-section">
          <div className="memore-hero-copy">
            <p className="section-label">{launch.storefront}</p>
            <div className="memore-hero-identity">
              <img
                className="memore-hero-icon"
                src={memore.iconSrc}
                alt=""
                width="1024"
                height="1024"
              />
              <div>
                <h1>MemoRe</h1>
                {(locale === "zh" || locale === "ja") && <p className="memore-local-name">{locale === "ja" ? "物語" : "物语"}</p>}
              </div>
            </div>

            <p className="memore-hero-tagline">{metadata.tagline}</p>
            <p className="memore-hero-introduction">{launch.introduction}</p>

            <div className="memore-hero-actions">
              <a className="memore-primary-link" href={metadata.appStoreUrl}>
                {launch.download} <span aria-hidden="true">↗</span>
              </a>
              <a className="memore-secondary-link" href="#inside-memore">
                {launch.preview}
              </a>
            </div>
          </div>

          <div className="memore-hero-visual" aria-hidden="true">
            {heroScreenshots.map((screenshot, index) => (
              <figure
                key={screenshot.src}
                className={`memore-hero-screen memore-hero-screen-${["one", "two", "three"][index]}`}
                style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}
              >
                <img
                  src={screenshot.src}
                  alt=""
                  width={screenshot.width}
                  height={screenshot.height}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="section memore-release-features" aria-labelledby="memore-features-title">
          <h2 id="memore-features-title" className="section-title">{launch.highlightsTitle}</h2>
          <div className="memore-release-feature-grid">
            {launch.features.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <ScreenshotGallery
          id="inside-memore"
          title={launch.screenshotsTitle}
          screenshots={galleryScreenshots}
          openScreenshot={launch.openScreenshot}
        />

        <ScreenshotGallery
          id="feature-screenshots"
          title={copy.moreScreenshots}
          screenshots={featureScreenshots[locale]}
          openScreenshot={launch.openScreenshot}
        />

        <section id="stories" className="section memore-stories-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">{copy.storiesTitle}</h2>
            </div>
          </div>

          <p className="memore-stories-intro">
            {copy.storiesIntro}
          </p>

          <div className="memore-stories-grid">
            {stories.map((story) => (
                <article
                  className="memore-story-card"
                  key={story.slug}
                  style={{ "--story-accent": story.accent } as CSSProperties}
                >
                  <Link
                    className="memore-story-card-image"
                    to={`${siteMemoRePath}/stories/${story.slug}`}
                    aria-label={`${copy.readStory} · ${story.title}`}
                  >
                    <img
                      src={story.cover.src}
                      alt={story.cover.alt}
                      loading="lazy"
                    />
                  </Link>
                  <div className="memore-story-card-copy">
                    <p>
                      <span>{story.category}</span>
                      {story.kind} · {story.feature}
                    </p>
                    <h3>
                      <Link to={`${siteMemoRePath}/stories/${story.slug}`}>
                        {story.title}
                      </Link>
                    </h3>
                    <p>{story.summary}</p>
                    <Link
                      className="memore-story-card-link"
                      to={`${siteMemoRePath}/stories/${story.slug}`}
                    >
                      {copy.readStory} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
            ))}
          </div>
        </section>

        <section id="story" className="section memore-story-section">
          <aside className="memore-story-heading">
            <h2 className="section-title">{copy.originTitle}</h2>
            <p className="memore-story-note">{copy.originNote}</p>
          </aside>

          <article className="memore-story-body">
            {originStory.map((paragraph, index) => (
              <p key={`memore-story-${index}`}>{paragraph}</p>
            ))}
          </article>
        </section>

        <section className="section memore-closing-section">
          <img
            src={memore.iconSrc}
            alt=""
            width="1024"
            height="1024"
            aria-hidden="true"
          />
          <a className="memore-primary-link" href={metadata.appStoreUrl}>
            {launch.download} <span aria-hidden="true">↗</span>
          </a>
          <nav className="memore-help-links" aria-label={`${copy.support} · ${copy.privacy}`}>
            <a href={`${siteMemoRePath}/support/`}>{copy.support}</a>
            <a href={`${siteMemoRePath}/privacy/`}>{copy.privacy}</a>
            <a href="mailto:support@playxeld.com">support@playxeld.com</a>
          </nav>
        </section>
      </main>
    </div>
  );
}

export default MemoRePage;
