import { baseUrl } from "@/config/constants";
import { Routes } from "@/config/routes";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [Routes.HOME, Routes.ABOUT_US, Routes.TERMS_AND_CONDITION, Routes.PRIVACY_POLICY];

    const staticUrls = staticPages.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        alternates: {
            languages: {
                en: `${baseUrl}/en${route}`,
                my: `${baseUrl}/my${route}`,
            },
        },
        priority: 0.8,
    }));

    const homepageUrl = {
        url: `${baseUrl}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        alternates: {
            languages: {
                en: `${baseUrl}/en`,
                my: `${baseUrl}/my`,
            },
        },
        priority: 1,
    };

    return [homepageUrl, ...staticUrls];
}
