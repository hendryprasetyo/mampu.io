import { LucideIcon, Copy, Check, ExternalLink } from "lucide-react";
import { useCallback, useState } from "react";

interface IContactCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  copyable?: boolean;
  external?: boolean;
  href?: string;
}

const ContactSection = ({
  label,
  value,
  icon: Icon,
  copyable = false,
  external = false,
  href,
}: IContactCardProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = useCallback(
    (text: string) => {
      navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    },
    [label],
  );

  return (
    <div className="group relative bg-card border rounded-xl p-4 hover:border-primary/50 transition-all duration-300 hover:shadow-md">
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />

      <div className="relative">
        <div className="flex items-start justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            {label}
          </p>

          {copyable && (
            <button
              onClick={() => copyToClipboard(value)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-muted rounded"
              title="Copy to clipboard"
            >
              {copiedField === label ? (
                <Check className="size-4 text-green-500" />
              ) : (
                <Copy className="size-4 text-muted-foreground" />
              )}
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 min-w-0">
          <Icon className="size-5 text-primary shrink-0" />

          {external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors flex items-center gap-2 group/link break-all"
            >
              {value}
              <ExternalLink className="size-4 opacity-0 group-hover/link:opacity-100 transition-opacity shrink-0" />
            </a>
          ) : href && !copyable ? (
            <a
              href={href}
              className="text-foreground hover:text-primary transition-colors truncate"
            >
              {value}
            </a>
          ) : (
            <p className="text-foreground break-all">{value}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
