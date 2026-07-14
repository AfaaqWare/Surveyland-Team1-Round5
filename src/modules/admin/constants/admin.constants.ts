import {
  PlusCircle,
  Users,
  BarChart2,
  Download,
  ClipboardList,
  FileText,
  Send,
  ChartPie,
  Calendar,
  Sheet,
} from "lucide-react";
export const Responses_states_Cards = [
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
    id: "LastedResponse",
    icon: Calendar,
    bgClass: "ds-publish-bg",
    iconClass: "ds-publish-icon",
  },
  {
    id: "SheetReady",
    icon: Sheet,
    bgClass: "ds-res-bg",
    iconClass: "ds-res-icon",
  },
];

export const ADMIN_STAT_CARDS = [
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
    bgClass: "ds-res-bg",
    iconClass: "ds-res-icon",
  },
  {
    id: "totalUsers",
    icon: Users,
    bgClass: "ds-action-blue-bg",
    iconClass: "ds-action-blue-icon",
  },
];

export const ADMIN_QUICK_ACTIONS = [
  {
    id: 1,
    label: "Create Survey",
    icon: PlusCircle,
    bgClass: "ds-action-teal-bg",
    iconClass: "ds-action-teal-icon",
    href: "/admin/dashboard/create",
  },
  {
    id: 2,
    label: "Manage Users",
    icon: Users,
    bgClass: "ds-action-blue-bg",
    iconClass: "ds-action-blue-icon",
    href: "/admin/dashboard/users",
  },
  {
    id: 3,
    label: "View Responses",
    icon: BarChart2,
    bgClass: "ds-action-green-bg",
    iconClass: "ds-action-green-icon",
    href: "/admin/dashboard/responses",
  },
  {
    id: 4,
    label: "Export Reports",
    icon: Download,
    bgClass: "ds-action-purple-bg",
    iconClass: "ds-action-purple-icon",
    href: "/admin/dashboard/export",
  },
];
