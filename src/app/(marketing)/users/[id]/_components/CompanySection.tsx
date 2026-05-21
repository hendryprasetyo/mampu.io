import { Building } from "lucide-react";

interface Company {
  name?: string;
  catchPhrase?: string;
  bs?: string;
}

interface ICompanySectionProps {
  company: Company;
}

const CompanySection = ({ company }: ICompanySectionProps) => {
  return (
    <div className="bg-card border rounded-xl p-6">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Building className="size-5 text-primary" />
        Company Information
      </h2>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Company Name</p>
          <p className="font-semibold">{company.name}</p>
        </div>

        {company.catchPhrase && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">Catchphrase</p>
            <p className="text-foreground italic line-clamp-2">
              &quot;{company.catchPhrase}&quot;
            </p>
          </div>
        )}

        {company.bs && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">Business</p>
            <p className="text-foreground line-clamp-2">{company.bs}</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default CompanySection;
