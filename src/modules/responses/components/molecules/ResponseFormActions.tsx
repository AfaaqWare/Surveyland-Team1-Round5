import Button from "@/shared/components/atoms/Button";
import { PiTelegramLogo } from "@/assets/icons/icons";

interface Props {
  onCancel: () => void;
  onReset: () => void;
  onSave: () => void;
  isPending?: boolean;
}

export default function ResponseFormActions({
  onCancel,
  onReset,
  onSave,
  isPending,
}: Props) {
  return (
    <div className="ds-bg rounded-xl flex items-center justify-end gap-3 p-4">
      <Button variant="ghost" size="sm" center={false} onClick={onCancel}>
        Cancel
      </Button>
      <Button variant="outline1" size="sm" center={false} onClick={onReset}>
        Reset
      </Button>
      <Button variant="primary" size="sm" center={false} onClick={onSave}>
        {isPending ? (
          "Saving..."
        ) : (
          <span className="flex items-center gap-2">
            <PiTelegramLogo className="w-4 h-4" /> Save Changes
          </span>
        )}
      </Button>
    </div>
  );
}
