import { PlusCircle, NotebookText, Share2, CirclePlus } from "lucide-react";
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
    iconBgColor: "#EBF9FA",
    iconColor: "#00B7C1",
  },
  {
    id: "draftSurveys",
    icon: FileText,
    iconBgColor: "#FFF8EC",
    iconColor: "#FFA630",
  },
  {
    id: "publishedSurveys",
    icon: Send,
    iconBgColor: "#EBFAF0",
    iconColor: "#2F9E44",
  },
  {
    id: "totalResponses",
    icon: ChartPie,
    iconBgColor: "#F0EBFA",
    iconColor: "#7950F2",
  },
];