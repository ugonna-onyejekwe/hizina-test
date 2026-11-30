import type {
  MetadataMedia,
  PostMetadata,
  ProfileMetadata,
} from "@/types/metadata";
import { ProductDataType, ProductImageType } from "@/types/products-meta-data";

export type DeepLinkPreviewData = {
  name: string;
  username: string;
  image?: string;
  content?: string;
  media?: {
    type: "image" | "video";
    url: string;
    thumbnail?: string;
  };
};

function parseMediaMetadata(value: string): MetadataMedia | null {
  if (!value) return null;

  try {
    return JSON.parse(value) as MetadataMedia;
  } catch {
    return null;
  }
}

function getBestMedia(
  metadata: MetadataMedia | null,
): DeepLinkPreviewData["media"] {
  if (!metadata) return undefined;

  const media = [...(metadata.resolutionCaches ?? [])]
    .filter((item) => Boolean(item.publicurl))
    .sort((a, b) => b.internetspeed - a.internetspeed)[0];

  if (!media?.publicurl) return undefined;

  return {
    type: media.stream || media.extension === "mp4" ? "video" : "image",
    url: media.publicurl,
    thumbnail: metadata.thumbnailurl || undefined,
  };
}

function getThumbnail(value: string): string | undefined {
  const metadata = parseMediaMetadata(value);

  const bestMedia = getBestMedia(metadata);

  return metadata?.thumbnailurl || bestMedia?.url || undefined;
}

function formatEngagementCount(num: number): string {
  if (num < 1000) return `${num}`;

  const units = [
    { value: 1_000_000_000, symbol: "B" },
    { value: 1_000_000, symbol: "M" },
    { value: 1_000, symbol: "K" },
  ];

  for (const unit of units) {
    if (num >= unit.value) {
      const formatted = (num / unit.value).toFixed(1).replace(/\.0$/, "");
      return `${formatted}${unit.symbol}`;
    }
  }

  return `${num}`;
}

function joinNaturally(parts: string[]): string {
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(" · ")} and ${parts[parts.length - 1]}`;
}

const MAX_ENGAGEMENT_LENGTH = 60;

function getEngagementDescription(data: PostMetadata): string {
  const likes = data.likes ?? 0;
  const comments = data.comments ?? 0;
  const shares = data.shares ?? 0;

  const stats: { count: number; singular: string; plural: string }[] = [
    { count: likes, singular: "like", plural: "likes" },
    { count: comments, singular: "comment", plural: "comments" },
    { count: shares, singular: "share", plural: "shares" },
  ];

  const buildParts = (items: typeof stats) =>
    items
      .filter((s) => s.count > 0)
      .map(
        (s) =>
          `${formatEngagementCount(s.count)} ${s.count === 1 ? s.singular : s.plural}`,
      );

  let parts = buildParts(stats);

  // Trim lowest-priority stats (shares, then comments) until it fits nicely.
  const droppable = [2, 1]; // indices into `stats`: shares, comments
  let working = [...stats];
  for (const idx of droppable) {
    const candidate = joinNaturally(buildParts(working));
    if (candidate.length <= MAX_ENGAGEMENT_LENGTH) break;
    working = working.filter((_, i) => i !== idx);
  }
  parts = buildParts(working);

  if (!parts.length) {
    return `A post by ${data.profileData.name || "a Hizina user"} on Hizina.`;
  }

  return joinNaturally(parts);
}
function getBrief(text: string, maxLength = 60): string {
  if (!text?.trim()) return "";

  const cleaned = text.trim().replace(/\s+/g, " ");

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  return `${cleaned.slice(0, maxLength).trim()}…`;
}

export function getPostPreview(data: PostMetadata): DeepLinkPreviewData & {
  title: string;
  description: string;
  author: string;
} {
  const mediaMetadata = parseMediaMetadata(data.metaData);

  const author = data.profileData.name || "Hizina";
  const username = data.profileData.username || "user";

  const title = data.post
    ? `${getBrief(data.post)}`
    : `${author} (@${username})`;

  const description = getEngagementDescription(data);

  return {
    title,
    description,
    author,
    name: author,
    username,
    image: getThumbnail(data.profileData.profilepicture),
    media: getBestMedia(mediaMetadata),
    content: data.post || undefined,
  };
}

function formatCount(n: number): string {
  if (n < 1000) return `${n}`;
  if (n < 1_000_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  if (n < 1_000_000_000)
    return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  return `${(n / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
}

function getProfileDescription(
  data: ProfileMetadata,
  author: string,
  username: string,
): string {
  const stats = [
    data.followers ? `${formatCount(data.followers)} followers` : null,
    data.numberofposts ? `${formatCount(data.numberofposts)} posts` : null,
    data.following ? `${formatCount(data.following)} following` : null,
  ].filter(Boolean);

  return stats.length
    ? `${stats.join(" · ")}`
    : `${author} (@${username}) on Hizina. Discover their profile, connections, conversations, and interests.`;
}

export function getProfilePreview(
  data: ProfileMetadata,
): DeepLinkPreviewData & {
  title: string;
  description: string;
  author: string;
} {
  const author = data.name || "Hizina";
  const username = data.username || "user";

  return {
    title: `${author} (@${username}) `,
    description: getProfileDescription(data, author, username),
    author,
    name: author,
    username,
    image: getThumbnail(data.profilepicture),
  };
}

type ProductPreviewType = {
  title: string;
  description: string;
  image?: string;
  price: number;
  oldPrice?: number;
  currency: string;
};

export function getProductPreview(
  product: ProductDataType,
): ProductPreviewType {
  const image = product.images.length
    ? getProductImageUrl(product.images[0])
    : undefined;

  return {
    title: product.productname,
    description: product.description,
    image,
    price: product.saleprice,
    oldPrice: product.oldprice || undefined,
    currency: product.currency,
  };
}

function getProductImageUrl(image: string): string | undefined {
  try {
    const parsedImage = JSON.parse(image) as ProductImageType;

    return parsedImage.resolutionCaches[0]?.publicurl || undefined;
  } catch {
    return undefined;
  }
}

export function getProductShareDescription(
  product: ProductPreviewType,
): string {
  const price =
    product.price !== undefined
      ? `${product.currency}${product.price.toLocaleString()}`
      : undefined;

  const discount =
    product.oldPrice !== undefined && product.price !== undefined
      ? `${Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )}% off`
      : undefined;

  const firstLine = [price, discount].filter(Boolean).join(" · ");

  const description = product.description
    ?.replace(/\s+/g, " ")
    .trim()
    .slice(0, 90);

  return [
    firstLine,
    description ? `${description}...` : undefined,
    "Shop on Hizina.",
  ]
    .filter(Boolean)
    .join(" | ");
}
