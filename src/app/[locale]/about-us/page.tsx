import { Routes } from "@/config/routes";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
   title: "About Us | The Future of Collaborative Learning",
   description:
      "A community-driven Q&A platform. Ask homework questions. Get answers from your peers. Learn smarter, together. Join for free.",
   alternates: {
      canonical: Routes.ABOUT_US,
   },
};

const AboutUsPage = () => {
   return <div>This is Maymyans About Us Page</div>;
};

export default AboutUsPage;
