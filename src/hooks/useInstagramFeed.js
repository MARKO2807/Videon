import { useEffect, useState } from "react";

// Behold JSON feed (https://behold.so). The feed ID is public — it carries no
// token — so it can live in the bundle. Set it in .env as VITE_BEHOLD_FEED_ID
// (and in Netlify → Site settings → Environment variables). While it is empty
// the section renders its placeholder grid.
const FEED_ID = import.meta.env.VITE_BEHOLD_FEED_ID ?? "";
const FEED_URL = FEED_ID ? `https://feeds.behold.so/${FEED_ID}` : null;

const CACHE_KEY = `behold:${FEED_ID}`;
const CACHE_TTL = 10 * 60 * 1000;

const TYPE_MAP = { VIDEO: "video", CAROUSEL_ALBUM: "carousel", IMAGE: "image" };

function compact(n) {
  if (typeof n !== "number") return null;
  if (n < 1000) return String(n);
  const units = [
    [1e6, "M"],
    [1e3, "K"],
  ];
  const [div, suffix] = units.find(([d]) => n >= d);
  const value = n / div;
  return `${value >= 100 ? Math.round(value) : value.toFixed(1).replace(/\.0$/, "")}${suffix}`;
}

function mapPost(post) {
  const sizes = post.sizes ?? {};
  const src = sizes.medium?.mediaUrl ?? post.thumbnailUrl ?? post.mediaUrl ?? null;
  const srcSet = ["small", "medium", "large"]
    .filter((k) => sizes[k]?.mediaUrl && sizes[k]?.width)
    .map((k) => `${sizes[k].mediaUrl} ${sizes[k].width}w`)
    .join(", ");

  return {
    id: post.id,
    type: TYPE_MAP[post.mediaType] ?? "image",
    image: src,
    srcSet: srcSet || undefined,
    alt: post.altText || post.prunedCaption?.slice(0, 120) || "",
    likes: compact(post.likeCount),
    comments: post.commentsCount ? compact(post.commentsCount) : null,
    href: post.permalink,
  };
}

function mapFeed(feed) {
  return {
    username: feed.username ?? null,
    avatar: feed.profilePictureUrl ?? null,
    followers: compact(feed.followersCount),
    following: compact(feed.followsCount),
    posts: Array.isArray(feed.posts) ? feed.posts.map(mapPost).filter((p) => p.image) : [],
  };
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    return Date.now() - at < CACHE_TTL ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage unavailable — fine, we just refetch next time */
  }
}

// Returns { status: "idle" | "loading" | "ready" | "error", feed }.
// "idle" means no feed is configured; callers fall back to placeholders.
export default function useInstagramFeed() {
  const [state, setState] = useState(() => {
    if (!FEED_URL) return { status: "idle", feed: null };
    const cached = readCache();
    return cached ? { status: "ready", feed: cached } : { status: "loading", feed: null };
  });

  useEffect(() => {
    if (!FEED_URL || state.status === "ready") return;
    const controller = new AbortController();

    fetch(FEED_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Behold feed ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const feed = mapFeed(json);
        writeCache(feed);
        setState({ status: "ready", feed });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.warn("[Portfolio] Instagram feed unavailable:", err);
        setState({ status: "error", feed: null });
      });

    return () => controller.abort();
    // Fetch once on mount; status only gates the cached path.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
