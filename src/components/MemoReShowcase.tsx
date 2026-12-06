import { Link } from "react-router-dom";
import { memore } from "../data/memore";
import { memoReLaunchCopy, memoReLaunchScreenshots, memoReMetadata } from "../data/memoreLaunch";
import { useI18n } from "../hooks/useI18n";

function MemoReShowcase() {
  const { locale } = useI18n();
  const metadata = memoReMetadata[locale];
  const copy = memoReLaunchCopy[locale];
  const screenshots = memoReLaunchScreenshots(locale);

  return (
    <section id="memore" className="section memore-home-section">
      <div className="section-header memore-home-heading">
        <h2 className="section-title memore-home-section-title">{locale === "en" ? "MemoRe" : metadata.name}</h2>
      </div>

      <article className="memore-home-card">
        <div className="memore-home-copy">
          <div className="memore-home-identity">
            <img className="memore-home-icon" src={memore.iconSrc} alt="" width="1024" height="1024" />
            <p className="memore-home-status">
              <span aria-hidden="true" />{copy.storefront}
            </p>
          </div>

          <h3 className="memore-home-tagline">{metadata.tagline}</h3>
          <p className="memore-home-summary">{copy.introduction}</p>

          <div className="memore-home-actions">
            <a href={metadata.appStoreUrl} className="memore-primary-link">
              {copy.download} <span aria-hidden="true">↗</span>
            </a>
            <Link to={metadata.path} className="memore-secondary-link">{copy.details}</Link>
          </div>
        </div>

        <div className="memore-home-visual" aria-hidden="true">
          {[screenshots[0], screenshots[1]].map((screenshot, index) => (
            <figure
              className={`memore-home-screen memore-home-screen-${index === 0 ? "primary" : "secondary"}`}
              key={screenshot.src}
              style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}
            >
              <img src={screenshot.src} alt="" width={screenshot.width} height={screenshot.height} loading="lazy" />
            </figure>
          ))}
        </div>
      </article>
    </section>
  );
}

export default MemoReShowcase;
