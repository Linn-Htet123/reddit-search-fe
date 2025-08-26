const ENV = {
   BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || "https://www.maymyan.org",
   BASE_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3100/api/v1",
   GOOGLE_TAG_MANAGER: process.env.GOOGLE_TAG_MANAGER || "",
   GOOGLE_ANALYTICS: process.env.GOOGLE_ANALYTICS || "",
} as const;

export default ENV;
