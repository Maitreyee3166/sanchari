import type { LucideIcon } from "lucide-react";

import {
  User,
  MapPin,
  Car,
  Phone,
  Shield,
  Siren,
} from "lucide-react";

interface SafetyTip {
  icon: LucideIcon;
  title: string;
  description: string;
}

const safetyTips: SafetyTip[] = [
  {
    icon: User,
    title: "Verify Your Routemate",
    description:
      "Check your routemate's profile and ride details before connecting or starting your journey.",
  },
  {
    icon: MapPin,
    title: "Share Your Live Location",
    description:
      "Share your live ride location with trusted friends or family so they can track your journey.",
  },
  {
    icon: Car,
    title: "Verify Ride Details",
    description:
      "Confirm the vehicle number, driver details, and pickup location before getting into the vehicle.",
  },
  {
    icon: Phone,
    title: "Stay Connected",
    description:
      "Keep your phone charged and maintain communication with your trusted contacts during the ride.",
  },
  {
    icon: Shield,
    title: "Protect Your Belongings",
    description:
      "Keep your valuables secure and avoid sharing sensitive personal or financial information.",
  },
  {
    icon: Siren,
    title: "Know Emergency Contacts",
    description:
      "Keep emergency numbers handy and contact the appropriate authorities if you feel unsafe.",
  },
];

export default safetyTips;