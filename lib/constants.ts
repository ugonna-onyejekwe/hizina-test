import { page_routes } from "@/app/routes";

export const SITE_URL = "https://hizina.com";

export const APP_STORE_URLS = {
  apple: "https://apps.apple.com/us/app/hizina/id6756198764",
  android:
    "https://play.google.com/store/apps/details?id=com.gbikna.hizina&pli=1",
};

export const SUPPORT_EMAIL = "noreply@hizina.com";

export const navlist = [
  {
    path: page_routes.features,
    name: "Features",
  },
  {
    path: page_routes.privacy,
    name: "Privacy and safety",
  },
  {
    path: "/support",
    name: "Support",
  },
];
