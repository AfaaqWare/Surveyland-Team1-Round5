import { PlusCircle, NotebookText, Share2, CirclePlus } from "lucide-react";
import { ClipboardList, FileText, Send, ChartPie } from "lucide-react";

export const QUICK_ACTIONS = [
  {
    id: 1,
    label: "Create Survey",
    icon: PlusCircle,
    iconbgColor: "#EEFAFB",
    iconColor: "#00B7C1",
    href: "/dashboard/create",
  },
  {
    id: 2,
    label: "Create Survey",
    icon: NotebookText,
    iconbgColor: "#EFF6FC",
    iconColor: "#0463DC",
    href: "/dashboard/create",
  },
  {
    id: 3,
    label: "Create Survey",
    icon: Share2,
    iconbgColor: "#F2FAF3",
    iconColor: "#1C9342",
    href: "/dashboard/create",
  },
  {
    id: 4,
    label: "Create Survey",
    icon: CirclePlus,
    iconbgColor: "#F6F4FC",
    iconColor: "#6561C6",
    href: "/dashboard/create",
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