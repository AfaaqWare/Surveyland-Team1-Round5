import Button from "@/shared/components/atoms/Button";
import { Eye, Pencil, Share2, PanelLeftOpen } from "lucide-react";

interface Props {
  onPreview: () => void;
  onEdit: () => void;
  onDetails: () => void;
}

export default function SurveyActions({
  onPreview,
  onEdit,
  onDetails,
}: Props) {
  return (
    <div className="flex items-center gap-2 px-4 pb-4 pt-2 mt-1">
      <Button
        variant="outline1"
        size="sm"
        center={false}
        onClick={onPreview}
        className="flex-1 flex items-center justify-center gap-1"
      >
        <Eye size={14} /> Preview
      </Button>
      <Button
        variant="outline1"
        size="sm"
        center={false}
        onClick={onEdit}
        className="flex-1 flex items-center justify-center gap-1 ds-border-sm"
      >
        <Pencil size={14} /> Edit
      </Button>
      <Button
        variant="outline1"
        size="sm"
        center={false}
        onClick={onDetails}
        className="flex-1 flex items-center justify-center gap-1 ds-border-sm"
      >
        <PanelLeftOpen size={14} /> Details
      </Button>
    </div>
  );
}
