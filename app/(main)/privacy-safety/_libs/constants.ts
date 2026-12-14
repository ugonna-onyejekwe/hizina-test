import Alert from "@/components/icons/alert";
import Bell from "@/components/icons/bell";
import Card from "@/components/icons/card";
import Check from "@/components/icons/check";
import EyeClose from "@/components/icons/eye-close";
import Loop from "@/components/icons/loop";
import Message from "@/components/icons/message";
import Money from "@/components/icons/money";
import Person from "@/components/icons/person";
import Phone from "@/components/icons/phone";
import Receipt from "@/components/icons/reciept";
import Restrict from "@/components/icons/restrict";
import Shield from "@/components/icons/shield";
import Team from "@/components/icons/team";

export const yourAccountYourRules = [
  {
    icon: Person,
    title: "Profile Privacy",
    description:
      "Manage who can view your profile and access the information you choose to share.",
    bgColor: "#2D67C7",
  },
  {
    icon: EyeClose,
    title: "Visibility Control",
    description:
      "Choose who can see your posts, stories, and shared content, where supported.",
    bgColor: "#B54879",
  },
  {
    icon: Loop,
    title: "Interaction Preference",
    description:
      "Manage who can message you, comment on your posts, or initiate calls.",
    bgColor: "#F7825F",
  },
  {
    icon: Bell,
    title: "Notification Settings",
    description:
      "Customize the notifications you receive and how you stay informed.",
    bgColor: "#785FF7",
  },
];

export const safeConversations = [
  {
    icon: Message,
    title: "Message Controls",
  },
  {
    icon: Restrict,
    title: "Restrict and Block",
  },
  {
    icon: Alert,
    title: "Report Content",
  },
  {
    icon: Phone,
    title: "Call Privacy",
  },
  {
    icon: Team,
    title: "Community Guideline",
  },
];

export const shopAndTransact = [
  {
    icon: Money,
    title: "Wallet Protection",
    description:
      "Security measures for wallet access and supported transactions.",
    bgColor: "#2D67C7",
  },
  {
    icon: Card,
    title: "Payment Security",
    description:
      "Secure payment processing through supported payment providers.",
    bgColor: "#B54879",
  },
  {
    icon: Receipt,
    title: "Transaction Records",
    description: "Review your wallet and payment history.",
    bgColor: "#F7825F",
  },
  {
    icon: Check,
    title: "Account Verification",
    description:
      "Verification measures designed to help protect accounts and reduce suspicious activity.",
    bgColor: "#785FF7",
  },
];

export const digitalCommunity = [
  {
    icon: Message,
    title: "Respectful Engagements",
  },
  {
    icon: Restrict,
    title: "Restrict and Block",
  },

  {
    icon: Shield,
    title: "Spam Prevention",
  },
  {
    icon: Team,
    title: "Community Guideline",
  },
];
