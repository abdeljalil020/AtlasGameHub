import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";

interface WilayaSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
}

const WILAYAS = [
  { code: "16", name: "Alger", delivery: "1-2 days", fee: 500 },
  { code: "31", name: "Oran", delivery: "2-3 days", fee: 800 },
  { code: "25", name: "Constantine", delivery: "2-4 days", fee: 1000 },
  { code: "09", name: "Blida", delivery: "1-2 days", fee: 600 },
  { code: "19", name: "Sétif", delivery: "3-4 days", fee: 1200 },
  { code: "06", name: "Béjaïa", delivery: "3-5 days", fee: 1400 },
  { code: "23", name: "Annaba", delivery: "3-5 days", fee: 1500 },
  { code: "13", name: "Tlemcen", delivery: "3-4 days", fee: 1300 },
  { code: "34", name: "Bordj Bou Arréridj", delivery: "3-4 days", fee: 1200 },
  { code: "10", name: "Bouira", delivery: "2-3 days", fee: 900 },
];

export default function WilayaSelector({ value, onChange, label = "Select Wilaya" }: WilayaSelectorProps) {
  const selectedWilaya = WILAYAS.find((w) => w.code === value);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger data-testid="select-wilaya">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Choose your wilaya" />
          </div>
        </SelectTrigger>
        <SelectContent>
          {WILAYAS.map((wilaya) => (
            <SelectItem key={wilaya.code} value={wilaya.code} data-testid={`option-wilaya-${wilaya.code}`}>
              <div className="flex items-center justify-between gap-4 w-full">
                <span className="font-medium">
                  {wilaya.code} - {wilaya.name}
                </span>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span>{wilaya.delivery}</span>
                  <span>{wilaya.fee} DZD</span>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selectedWilaya && (
        <p className="text-sm text-muted-foreground" data-testid="text-delivery-info">
          Delivery: {selectedWilaya.delivery} • Fee: {selectedWilaya.fee} DZD
        </p>
      )}
    </div>
  );
}
