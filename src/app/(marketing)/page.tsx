import { Metadata } from "next";
import HomePage from "./_components/HomePage";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Home Page",
    description: "Description Home Page",
    openGraph: {
      title: "Home Page",
      description: "Description Home Page",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Home Page",
      description: "Description Home Page",
    },
  };
}

export default function Index() {
  return <HomePage />;
}
