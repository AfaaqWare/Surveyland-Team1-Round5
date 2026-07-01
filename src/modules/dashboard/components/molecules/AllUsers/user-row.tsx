import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { User } from "@/modules/dashboard/types/dashboard.types";
import { BadgeCheck, Trash2, CircleX } from "lucide-react";

interface UserRowProps {
  index: number;
  user: User;
}
export default function UserRow({ user, index }: UserRowProps) {
  return (
    <tr className="ds-bg shadow-sm align-middle">
      <td className="px-2 md:px-4 py-3 md:py-4">{index}</td>

      <td className="px-4 py-5 rounded-l-xl">
        <div className="flex items-center gap-3">
          <img
            src={user.image}
            alt={user.name}
            className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border border-gray-100"
          />

          <div className="flex flex-col">
            <Text className="font-semibold ds-text-primary">{user.name}</Text>

            <Text className="hidden md:block ds-text-sm ds-text-secondary">
              {user.email}
            </Text>
          </div>
        </div>
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium ${
            user.isEmailVerified
              ? "border border-green-200 bg-green-50 text-green-600"
              : "border border-red-200 bg-red-50 text-red-600"
          }`}
        >
          {user.isEmailVerified ? (
            <>
              <BadgeCheck size={16} />
              Verified
            </>
          ) : (
            <>
              <CircleX size={16} />
              Not Verified
            </>
          )}
        </span>
      </td>

      <td className="px-4 py-4">
        <select className="min-w-27.5 ds-text-sm rounded-lg border px-3 py-2">
          <option>{user.role}</option>
        </select>
      </td>

      <td className="px-4 py-4">
        {new Date(user.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>

      <td className="px-4 py-4 rounded-r-xl text-center">
        <Button
          variant="secondary"
          size="sm"
          className="inline-flex items-center gap-2 border-red-600 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} fill="currentColor" />
          <span className="hidden md:inline">Delete</span>
        </Button>
      </td>
    </tr>
  );
}
