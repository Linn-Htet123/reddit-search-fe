import ENV from "@/config/constants";
import { Routes } from "@/config/routes";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [Routes.ABOUT_US, Routes.TERMS_AND_CONDITION, Routes.PRIVACY_POLICY];

    const staticUrls = staticPages.map((route) => ({
        url: `${ENV.BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        alternates: {
            languages: {
                en: `${ENV.BASE_URL}/en${route}`,
                my: `${ENV.BASE_URL}/my${route}`,
            },
        },
        priority: 0.8,
    }));

    const homepageUrl = {
        url: `${ENV.BASE_URL}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        alternates: {
            languages: {
                en: `${ENV.BASE_URL}/en`,
                my: `${ENV.BASE_URL}/my`,
            },
        },
        priority: 1,
    };

    return [homepageUrl, ...staticUrls];
}
