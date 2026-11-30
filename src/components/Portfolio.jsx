import { Heart, MessageCircle, Video, Layers, Play, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import useInstagramFeed from "../hooks/useInstagramFeed.js";
import { InstagramIcon } from "./SocialIcons.jsx";
import SectionTitle from "./SectionTitle.jsx";
import "./Portfolio.css";

export const INSTAGRAM_HANDLE = "kiki.tke";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

const DISPLAY_NAME = "Videon";
const GRID_SIZE = 6;

// Grid options — flip these to change what each post card shows.
const SHOW_LIKES = false;
const SHOW_COMMENTS = false; // counts of 0 are always hidden

// Shown while the feed loads, when no feed is configured, or if it fails.
const PLACEHOLDER_POSTS = Array.from({ length: GRID_SIZE }, (_, i) => ({
  id: `placeholder-${i}`,
  type: ["video", "video", "carousel", "image", "video", "carousel"][i],
  image: null,
  likes: null,
  comments: null,
  href: INSTAGRAM_URL,
}));

const TYPE_ICON = { video: Video, carousel: Layers, image: null };

function PostCard({ post, index, t, loading }) {
  const TypeIcon = TYPE_ICON[post.type];

  return (
    <li className="ig-post" data-reveal data-stagger={index % 3}>
      <a
        className="ig-post-link"
        href={post.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.portfolio.postLabel} ${index + 1}`}
      >
        <div className="ig-post-media">
          {post.image ? (
            <img
              src={post.image}
              srcSet={post.srcSet}
              sizes="(min-width: 640px) 300px, 50vw"
              alt={post.alt}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className={`ig-post-placeholder ig-post-placeholder--${index % 3}${
                loading ? " ig-post-placeholder--loading" : ""
              }`}
            >
              <Play size={26} strokeWidth={1.5} aria-hidden="true" />
              <span>{loading ? t.portfolio.loading : t.portfolio.placeholder}</span>
            </div>
          )}
          {TypeIcon && (
            <span className="ig-post-type" aria-hidden="true">
              <TypeIcon size={18} strokeWidth={1.8} />
            </span>
          )}
          <span className="ig-post-hover" aria-hidden="true">
            <InstagramIcon width={26} height={26} />
          </span>
        </div>

        {(SHOW_LIKES || SHOW_COMMENTS) && (
          <div className="ig-post-meta">
            {SHOW_LIKES && post.likes != null && (
              <span className="ig-post-stat">
                <Heart size={17} strokeWidth={1.8} aria-hidden="true" />
                {post.likes}
              </span>
            )}
            {SHOW_COMMENTS && post.comments != null && (
              <span className="ig-post-stat">
                <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
                {post.comments}
              </span>
            )}
          </div>
        )}
      </a>
    </li>
  );
}

export default function Portfolio() {
  const { t } = useLang();
  const p = t.portfolio;
  const { status, feed } = useInstagramFeed();

  const live = status === "ready" && feed?.posts.length > 0;
  const posts = live ? feed.posts.slice(0, GRID_SIZE) : PLACEHOLDER_POSTS;
  const handle = (live && feed.username) || INSTAGRAM_HANDLE;
  const profileUrl = `https://www.instagram.com/${handle}/`;

  return (
    <section id="portfolio" className="portfolio page-section">
      <div className="portfolio-inner">
        <SectionTitle eyebrow={p.eyebrow} heading={p.title} sub={p.sub} />

        <div className="ig-profile" data-reveal>
          <a
            className="ig-avatar"
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`@${handle} — Instagram`}
          >
            <span className="ig-avatar-inner">
              {live && feed.avatar ? (
                <img src={feed.avatar} alt="" />
              ) : (
                <span className="ig-avatar-mark" aria-hidden="true">V</span>
              )}
            </span>
          </a>

          <div className="ig-profile-body">
            <div className="ig-profile-id">
              <h3 className="ig-profile-name">{DISPLAY_NAME}</h3>
              <p className="ig-profile-handle">@{handle}</p>
            </div>

            <dl className="ig-stats">
              <div>
                <dt>{p.stats.followers}</dt>
                <dd>{(live && feed.followers) || "—"}</dd>
              </div>
              <div>
                <dt>{p.stats.following}</dt>
                <dd>{(live && feed.following) || "—"}</dd>
              </div>
            </dl>
          </div>

          <a className="ig-follow" href={profileUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon width={16} height={16} aria-hidden="true" />
            {p.follow}
          </a>
        </div>

        <ul className="ig-grid" aria-busy={status === "loading"}>
          {posts.map((post, i) => (
            // Keyed by slot so the revealed <li> survives the placeholder → live swap.
            <PostCard key={i} post={post} index={i} t={t} loading={status === "loading"} />
          ))}
        </ul>

        <div className="portfolio-more" data-reveal>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer">
            {p.more}
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
