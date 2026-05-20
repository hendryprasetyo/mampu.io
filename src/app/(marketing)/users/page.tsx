import { Metadata } from "next";
import UserListPage from "./_components/UserListPage";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "User List Page",
    description: "Description User List Page",
    openGraph: {
      title: "User List Page",
      description: "Description User List Page",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "User List Page",
      description: "Description User List Page",
    },
  };
}

export default function Index() {
  return <UserListPage />;
}
