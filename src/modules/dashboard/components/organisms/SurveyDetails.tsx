"use client";

import { useSurveyDetails } from "../../hooks/useSurveyDetils";
import Images from "@/shared/components/atoms/Images";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { usePathname } from "next/navigation";
import Button from "@/shared/components/atoms/Button";
import { usePublishSurvey } from "../../hooks/usePublishSurvey";
import {
  Calendar,
  User,
  ClipboardList,
  Clock9,
  Link,
  Eye,
  Pencil,
  Trash,
} from "@/assets/icons/icons";
import Icon from "@/shared/components/atoms/Icon";
import HeaderDashboard from "../molecules/HeaderDashboard";
interface Props {
  surveyId: string;
}
export default function SurveyDetails({ surveyId }: Props) {
  const { survey, isLoading, isError } = useSurveyDetails(surveyId);
  const { mutate, data, isPending } = usePublishSurvey();
  const pathname = usePathname();

  console.log("PATHNAME =", pathname);
  console.log("SURVEY ID =", surveyId);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (!survey) return null;
  if (isError) {
    return <div>Something went wrong</div>;
  }
  const publicLink = data?.link || survey.link;

  return (
    <div className="ds-container">
      <HeaderDashboard
        title="My Surveys"
        text="Manage, Edit and track all your Survey"
        isBtn={true}
        selectedSurveyId={survey.id}
      />
      <div className="grid grid-cols-3 w-full   gap-10 p-5 ds-bg rounded-lg">
        <div className="col-span-1">
          <Images
            src={survey.cover}
            alt={survey.title}
            width={500}
            height={500}
            className=" object-cover rounded-xl"
            priority
          />
        </div>
        <div className="flex flex-col items-start justify-around gap-4  py-12 px-3 col-span-2 ">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className={`px-5 py-1 rounded-full bg-gray-100`}>
                <Text className="capitalize ds-text-sm">{survey.status}</Text>
              </div>
              <Button
                loading={isPending}
                onClick={() => mutate(surveyId)}
                size="sm"
              >
                Publish Survey
              </Button>
            </div>

            <Title className="ds-text-2xl mb-6">{survey.title}</Title>

            <Text className="ds-text-secondary max-w-3xl mt-6">
              {survey.description}
            </Text>

            <div className="flex justify-around items-center gap-10 mt-6">
              <div className="flex gap-2">
                <Icon IconComponent={Calendar} />
                <Text size="sm">{survey.createdAt}</Text>
              </div>
              <div className="flex gap-2">
                <Icon IconComponent={ClipboardList} />
                <Text size="sm">Question: {survey.questions.length}</Text>
              </div>
              <div className="flex gap-2">
                <Icon IconComponent={User} />
                <Text size="sm">{survey.updatedAt}</Text>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 rounded-lg p-5 flex gap-4">
        <div className="ds-bg p-5 rounded-lg">
          <Title size="sm" className="mb-5 font-bold ">
            Overview
          </Title>
          <div className="flex gap-3 w-full mb-3 ">
            <Icon IconComponent={Clock9} size={20} />
            <Text size="sm">Survey ID </Text>
            <Text size="sm">{survey.id}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3 ">
            <Icon IconComponent={Clock9} size={20} />
            <Text size="sm">Status </Text>
            <Text size="sm">{survey.status}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3 ">
            <Icon IconComponent={Clock9} size={20} />
            <Text size="sm">Created At </Text>
            <Text size="sm">{survey.createdAt}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3 ">
            <Icon IconComponent={Clock9} size={20} />
            <Text size="sm">Updated At </Text>
            <Text size="sm">{survey.updatedAt}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3 ">
            <Icon IconComponent={Link} size={20} />
            <Text>Link : </Text>
            <Text size="sm">{publicLink || "No Published yet"}</Text>
          </div>
        </div>
        <div className="ds-bg p-3 rounded-lg w-70">
          <div className="flex gap-4  items-center">
            <Title size="sm" className=" font-bold ">
              Question ({survey.questions.length})
            </Title>
          </div>
          <Button
            size="sm"
            className="h-10 gap-2 w-full mt-3"
            variant="outline1"
          >
            <Icon IconComponent={ClipboardList} size={20} />
            View All Questions
          </Button>
          <Button
            size="sm"
            className="h-10 gap-2 w-full mt-3"
            variant="outline1"
          >
            <Icon IconComponent={Pencil} size={20} />
            Edit
          </Button>
          <Button
            size="sm"
            className="h-10 gap-2 w-full mt-3"
            variant="outline1"
          >
            <Icon IconComponent={Eye} size={20} />
            preview
          </Button>
          <Button size="sm" className="h-10 gap-2 w-full mt-3" variant="red">
            <Icon IconComponent={Trash} size={20} color="red" />
            Delete
          </Button>
        </div>
      </div>
      {/* Header */}
    </div>
  );
}
