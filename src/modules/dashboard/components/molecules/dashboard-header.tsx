import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import React from "react";

export default function DashboardHeader({ title }: { title: string }) {
  return (
    <div className="flex justify-between items-center w-full!">
      <Title size="md">{title}</Title>
      <div className="flex gap-2">
        <Button tag="link" href="/pricing" variant="orange">
          View Plans
        </Button>
        <Button tag="link" href="create">
          Create Survey
        </Button>
      </div>
    </div>
  );
}
