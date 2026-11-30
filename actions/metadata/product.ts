import "server-only";

import type { MetadataApiResponse } from "@/types/metadata";
import { ProductDataType } from "@/types/products-meta-data";

const BASE_URL = process.env.UPLOAD_BASE_URL;
const API_KEY = process.env.HIZINA_METADATA_KEY;

type GetPostMetadataParams = {
  productRegion: string;
  productId: string;
  oliviaId: string;
};

type GetPostMetadataResult = {
  data: ProductDataType | null;
  error: string | null;
};

export async function getProductMetadata({
  productRegion,
  productId,
  oliviaId,
}: GetPostMetadataParams): Promise<GetPostMetadataResult> {
  if (!BASE_URL || !API_KEY) {
    return {
      data: null,
      error: "Hizina metadata configuration is missing",
    };
  }

  try {
    const response = await fetch(`${BASE_URL}/api/metadata/product`, {
      method: "GET",
      headers: {
        accept: "*/*",
        key: API_KEY,
        productregion: productRegion,
        oliviaid: oliviaId,
        productid: productId,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        data: null,
        error: `Failed to fetch product metadata: ${response.status} ${response.statusText}`,
      };
    }

    const result: MetadataApiResponse<ProductDataType> = await response.json();

    if (!result.success || !result.data) {
      return {
        data: null,
        error: result.message || "Failed to fetch product metadata",
      };
    }

    return {
      data: result.data,
      error: null,
    };
  } catch {
    return {
      data: null,
      error: "Unable to fetch product metadata",
    };
  }
}
