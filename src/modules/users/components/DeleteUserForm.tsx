import { useDeleteUser } from "../hooks/useDeleteUser";
import Button from "@/shared/components/atoms/Button";
interface Props {
  id: number;
}
export default function DeleteUserForm({ id }: Props) {
  const { isPending, mutate } = useDeleteUser();
  const handleDelate = () => {
    mutate(id, {
      onSuccess: () => {
        alert("تم حذف المتسخدم بنجاح ");
      },
      onError: (error) => {
        alert("حدث خطا اثناء الحذف ");
        console.error(error);
      },
    });
  };
  return (
    <div>
      <Button onClick={handleDelate}>
        {isPending ? "جاري الحذف " : "حذف المستخدم "}
      </Button>
    </div>
  );
}
