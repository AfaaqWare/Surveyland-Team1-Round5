import {
  PlusCircle,
  NotebookText,
  Share2,
  CirclePlus,
  FileX,
} from "lucide-react";
import { ClipboardList, FileText, Send, ChartPie } from "lucide-react";

export const QUICK_ACTIONS = [
  {
    id: 1,
    label: "Create Survey",
    icon: PlusCircle,
    bgClass: "ds-action-teal-bg",
    iconClass: "ds-action-teal-icon",
    href: "/dashboard/create",
  },
  {
    id: 2,
    label: "My Surveys",
    icon: NotebookText,
    bgClass: "ds-action-blue-bg",
    iconClass: "ds-action-blue-icon",
    href: "/dashboard/surveys",
  },
  {
    id: 3,
    label: "View Analytics",
    icon: Share2,
    bgClass: "ds-action-green-bg",
    iconClass: "ds-action-green-icon",
    href: "/dashboard/analytics",
  },
  {
    id: 4,
    label: "Share Survey",
    icon: CirclePlus,
    bgClass: "ds-action-purple-bg",
    iconClass: "ds-action-purple-icon",
    href: "/dashboard/share",
  },
  {
    id: 5,
    label: "All Users",
    icon: CirclePlus,
    bgClass: "ds-action-purple-bg",
    iconClass: "ds-action-purple-icon",
    href: "/dashboard/users",
  },
];

export const STATS_OVERVIEW_COLORS: Record<string, string> = {
  published: "#0AB4C5",
  draft: "#FECC5A",
  closed: "#8781D7",
};

export const STAT_CARDS = [
  {
    id: "totalSurveys",
    icon: ClipboardList,
    bgClass: "ds-total-bg",
    iconClass: "ds-total-icon",
  },
  {
    id: "draftSurveys",
    icon: FileText,
    bgClass: "ds-draft-bg",
    iconClass: "ds-draft-icon",
  },
  {
    id: "publishedSurveys",
    icon: Send,
    bgClass: "ds-publish-bg",
    iconClass: "ds-publish-icon",
  },
  {
    id: "totalResponses",
    icon: ChartPie,
    bgClass: "ds-res-bg ",
    iconClass: "ds-res-icon",
  },
];

export const SURVEY_STATUS_ICON_STYLES: Record<
  string,
  { bgClass: string; iconClass: string; icon: React.ElementType }
> = {
  open: {
    bgClass: "ds-badge-gray-bg",
    iconClass: "ds-badge-gray-text",
    icon: FileText,
  },
  draft: { bgClass: "ds-draft-bg", iconClass: "ds-draft-icon", icon: FileText },
  published: {
    bgClass: "ds-publish-bg",
    iconClass: "ds-publish-icon",
    icon: Send,
  },
  closed: {
    bgClass: "ds-badge-purple-bg",
    iconClass: "ds-badge-purple-text",
    icon: FileX,
  },
};
