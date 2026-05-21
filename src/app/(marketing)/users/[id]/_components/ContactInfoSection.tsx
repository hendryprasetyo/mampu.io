import { Mail, Phone, Globe, Building, MapPin } from "lucide-react";
import ContactSection from "./ContactSection";

interface Company {
  name?: string;
}

interface Address {
  city?: string;
}

interface User {
  email?: string;
  phone?: string;
  website?: string;
  company?: Company;
  address?: Address;
}

interface IContactInfoSectionProps {
  user: User;
}

const ContactInfoSection = ({ user }: IContactInfoSectionProps) => {
  const contactInfo = [
    {
      label: "Email",
      value: user.email,
      icon: Mail,
      copyable: true,
      href: `mailto:${user.email}`,
    },
    {
      label: "Phone",
      value: user.phone,
      icon: Phone,
      copyable: true,
    },
    {
      label: "Website",
      value: user.website,
      icon: Globe,
      external: true,
      href: `https://${user.website}`,
    },
    {
      label: "Company",
      value: user.company?.name,
      icon: Building,
    },
    {
      label: "City",
      value: user.address?.city,
      icon: MapPin,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {contactInfo.map((info) => {
        if (!info.value) return null;

        return (
          <ContactSection
            key={info.label}
            label={info.label}
            value={info.value as string}
            icon={info.icon}
            copyable={info.copyable}
            external={info.external}
            href={info.href}
          />
        );
      })}
    </div>
  );
};

export default ContactInfoSection;
