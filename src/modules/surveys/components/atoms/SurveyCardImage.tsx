import CardImg from "@/shared/components/atoms/CardImg";
import SurveyCardDropdown from "../molecules/SurveyCardDropdown";
import { FileText } from "lucide-react";

interface Props {
  cover: string | null;
  onPreview: () => void;
  onEdit: () => void;
  onPublish: () => void;
  onCopyLink: () => void;
  onDelete: () => void;
}

export default function SurveyCardImage({
  cover,
  onPreview,
  onEdit,
  onPublish,
  onCopyLink,
  onDelete,
}: Props) {
  return (
    <div className="relative w-full">
      <div className="rounded-t-2xl overflow-hidden">
        {cover ? (
          <CardImg
            src={cover}
            alt="survey cover"
            className="h-40 rounded-t-2xl rounded-b-none"
          />
        ) : (
          <div className="h-52 w-full rounded-t-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <FileText size={40} className="text-gray-300 dark:text-gray-600" />
          </div>
        )}
      </div>
      <div className="absolute top-3 right-3">
        <SurveyCardDropdown
          onPreview={onPreview}
          onEdit={onEdit}
          onPublish={onPublish}
          onCopyLink={onCopyLink}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
