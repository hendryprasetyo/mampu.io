import { IUser } from "@/types/response";

export const userColumns: {
  key: keyof IUser | "activity";
  label: string;
}[] = [
  {
    key: "name",
    label: "Name",
  },
  {
    key: "email",
    label: "Email",
  },
  {
    key: "website",
    label: "Website",
  },
  {
    key: "action",
    label: "Action",
  },
];
