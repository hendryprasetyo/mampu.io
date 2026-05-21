import { MapPin } from "lucide-react";

interface Geo {
  lat?: string;
  lng?: string;
}

interface Address {
  street?: string;
  city?: string;
  zipcode?: string;
  geo?: Geo;
}

interface ILocationCardProps {
  address: Address;
}

const AddressSection = ({ address }: ILocationCardProps) => {
  return (
    <div className="bg-card border rounded-xl p-6">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <MapPin className="size-5 text-primary" />
        Location
      </h2>

      <div className="space-y-3 text-sm">
        {address.street && (
          <div>
            <p className="text-muted-foreground">Street</p>
            <p className="font-medium">{address.street}</p>
          </div>
        )}

        {address.city && (
          <div>
            <p className="text-muted-foreground">City</p>
            <p className="font-medium">{address.city}</p>
          </div>
        )}

        {address.zipcode && (
          <div>
            <p className="text-muted-foreground">Zip Code</p>
            <p className="font-medium">{address.zipcode}</p>
          </div>
        )}

        {address.geo && (
          <div className="pt-2 border-t">
            <p className="text-muted-foreground text-xs mb-1">Coordinates</p>
            <p className="font-mono text-xs">
              {address.geo.lat}, {address.geo.lng}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default AddressSection;
