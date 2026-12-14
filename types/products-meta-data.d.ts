export type ProductImageType = {
  thumbnailurl: string;
  resolutionCaches: {
    internetspeed: number;
    publicurl: string;
    extension: string;
    stream: boolean;
    region: string;
  }[];
};

export type ProductDataType = {
  productid: string;
  oliviaid: string;
  productname: string;
  description: string;
  currency: string;
  vat: number;
  saleprice: number;
  oldprice: number;
  visible: boolean;
  quantity: number;
  images: string[];
  hasvariant: boolean;
  region: string;
  active: boolean;
  ishimart: boolean;
};
