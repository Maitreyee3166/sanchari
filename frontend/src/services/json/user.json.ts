import type { userInfo } from "../../types/interface/user.interface";

import {
  Route,
  Users,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface AboutUsItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const aboutUs: AboutUsItem[] = [
  {
    icon: Route,
    title: "Smart Route Matching",
    desc: "Find people travelling along routes similar to yours.",
  },
  {
    icon: Users,
    title: "Meaningful Connections",
    desc: "Connect with fellow travellers before booking your ride.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    desc: "Make informed travel decisions with available profile and ride details.",
  },
  {
    icon: Wallet,
    title: "Affordable Travel",
    desc: "Discover shared travel opportunities that can help reduce commuting costs.",
  },
];

const User: userInfo[] = [
  {
    name: "Ananya",
    distance: "2.1 km overlap",
    time: "8:30 AM"
  },
  {
    name: "Rahul",
    distance: "4.8 km overlap",
    time: "8:45 AM"
  },
  {
    name: "Soham",
    distance: "3.2 km overlap",
    time: "9:00 AM"
  }
];

export default User;

