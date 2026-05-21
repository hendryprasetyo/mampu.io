import { Metadata } from "next";
import UserDetailPage from "./_components/UserDetailPage";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "User Detail Page",
    description: "Description User Detail Page",
    openGraph: {
      title: "User Detail Page",
      description: "Description User Detail Page",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "User Detail Page",
      description: "Description User Detail Page",
    },
  };
}

export default async function Index({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  return <UserDetailPage identifier={id} />;
}
