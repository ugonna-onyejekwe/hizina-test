import type { Metadata } from "next";

import { getProductMetadata } from "@/actions/metadata/product";
import {
  getProductPreview,
  getProductShareDescription,
} from "@/utilities/metadata-helpers";
import { SITE_URL } from "@/lib/constants";
import { DeepLinkPreview } from "@/app/_components/deep-link-preview";

type ProductPageProps = {
  params: Promise<{
    productRegion: string;
    hashOliviaId: string;
    hashProductId: string;
    userRegion: string;
    hashSystemId: string;
  }>;
};

const DEFAULT_TITLE = "Product | Hizina";

const DEFAULT_DESCRIPTION =
  "Discover products, communities, conversations, and commerce on Hizina.";

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { productRegion, hashOliviaId, hashProductId } = await params;

  const canonicalUrl = `${SITE_URL}/product/${productRegion}/${hashProductId}`;

  const result = await getProductMetadata({
    productRegion,
    productId: hashProductId,
    oliviaId: hashOliviaId,
  });

  if (!result.data) {
    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,

      alternates: {
        canonical: canonicalUrl,
      },

      robots: {
        index: false,
        follow: true,
      },

      openGraph: {
        type: "website",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        url: canonicalUrl,
        siteName: "Hizina",
      },

      twitter: {
        card: "summary",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
      },
    };
  }

  const preview = getProductPreview(result.data);

  const title = preview.title || DEFAULT_TITLE;
  const description = getProductShareDescription(preview);

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: "Hizina",

      ...(preview.image
        ? {
            images: [
              {
                url: preview.image,
                alt: `${title} product image`,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: preview.image ? "summary_large_image" : "summary",
      title,
      description,

      ...(preview.image
        ? {
            images: [preview.image],
          }
        : {}),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { productRegion, hashOliviaId, hashProductId } = await params;

  const result = await getProductMetadata({
    productRegion,
    productId: hashProductId,
    oliviaId: hashOliviaId,
  });

  const preview = result.data ? getProductPreview(result.data) : undefined;

  return (
    <DeepLinkPreview
      type="product"
      data={
        preview
          ? {
              name: preview.title,
              description: preview.description,
              image: preview.image,
              price: preview.price,
              oldPrice: preview.oldPrice,
              currency: preview.currency,
            }
          : undefined
      }
    />
  );
}
