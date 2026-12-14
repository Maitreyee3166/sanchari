import type { LucideIcon } from "lucide-react";
import type { DashboardStatKey } from "../../type/dashboard.type";

export interface DashboardStatCard {
  title: string;
  key: DashboardStatKey;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export interface DashboardStatsProps {
  cardKey: DashboardStatKey;
}


export interface DashboardQuickAction {
  title: string;
  icon: LucideIcon;
  path: string;
}


export interface BookingsTableRowProps {
  booking: any;
}