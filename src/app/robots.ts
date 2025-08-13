import { baseUrl } from "@/config/constants";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: ["/"],
            disallow: [],
        },
        sitemap: [`${baseUrl}/sitemap.xml`],
    };
}
