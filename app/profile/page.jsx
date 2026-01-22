"use client";

import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  MapPin,
  FileText,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
} from "lucide-react";

import MobileLayout from "@/components/layout/MobileLayout";
import { Button } from "@/components/ui/button";
import { NotificationToggle } from "@/components/notifications/NotificationPermissionBanner";
import { currentUser, userStats } from "@/data/mockData";
import { cn } from "@/lib/utils";

const SettingItem = ({
  icon,
  label,
  value,
  onClick,
  variant = "default",
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left",
      variant === "danger"
        ? "hover:bg-critical/10"
        : "hover:bg-muted"
    )}
  >
    <div
      className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center",
        variant === "danger"
          ? "bg-critical/10"
          : "bg-primary/10"
      )}
    >
      {icon}
    </div>

    <div className="flex-1">
      <p
        className={cn(
          "font-medium text-sm",
          variant === "danger" && "text-critical text-[#DC2828]"
        )}
      >
        {label}
      </p>
      {value && (
        <p className="text-xs text-muted-foreground">
          {value}
        </p>
      )}
    </div>

    <ChevronRight
      className={cn(
        "w-4 h-4",
        variant === "danger"
          ? "text-critical text-[#DC2828]"
          : "text-muted-foreground"
      )}
    />
  </button>
);

const Profile = () => {
  const router = useRouter();

  return (
    <MobileLayout>
      <div className="p-4 space-y-5 animate-fade-in">
        {/* Profile Header */}
        <div className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-card">
          <div className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {currentUser.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold">
              {currentUser.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {/* {currentUser.area} */}
            </p>
            <div className="flex items-center gap-1 mt-1 text-xs text-primary">
              <Shield className="w-3 h-3" />
              <span>Active Citizen</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="p-4 bg-card rounded-xl shadow-card">
          <h3 className="font-semibold mb-3">
            Your Impact
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-2xl text-[#193966] font-bold text-primary">
                {userStats.totalReported}
              </span>
              <p className="text-xs text-muted-foreground">
                Issues Reported
              </p>
            </div>
            <div>
              <span className="text-2xl text-[#38B86D] font-bold text-success">
                {userStats.resolved}
              </span>
              <p className="text-xs text-muted-foreground">
                Resolved
              </p>
            </div>
            <div>
              <span className="text-2xl font-bold text-[#F59F0A] text-warning">
                {userStats.inProgress}
              </span>
              <p className="text-xs text-muted-foreground">
                In Progress
              </p>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="p-3 border-b border-border">
            <h3 className="font-semibold text-sm text-muted-foreground">
              Personal Details
            </h3>
          </div>
          <div className="p-2">
            <SettingItem
              icon={<User className="w-5 h-5 text-primary" />}
              label="Full Name"
              value={currentUser.name}
            />
            {/* <SettingItem
              icon={<Phone className="w-5 h-5 text-primary" />}
              label="Phone Number"
              value={currentUser.phone}
            /> */}
            {/* <SettingItem
              icon={<MapPin className="w-5 h-5 text-primary" />}
              label="Area"
              value={currentUser.area}
            /> */}
          </div>
        </div>

        {/* Settings */}
        {/* <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="p-3 border-b border-border">
            <h3 className="font-semibold text-sm text-muted-foreground">
              Settings
            </h3>
          </div>
          <div className="p-2">
            <SettingItem
              icon={<Globe className="w-5 h-5 text-primary" />}
              label="Language"
              value="English"
            />
          </div>
          <div className="px-4 pb-4">
            <NotificationToggle />
          </div>
        </div> */}

        {/* Support */}
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="p-3 border-b border-border">
            <h3 className="font-semibold text-sm text-muted-foreground">
              Support
            </h3>
          </div>
          <div className="p-2">
            <SettingItem
              icon={<HelpCircle className="w-5 h-5 text-primary" />}
              label="Help & Support"
              value="FAQs, Contact Us"
            />
            <SettingItem
              icon={<FileText className="w-5 h-5 text-primary" />}
              label="Terms & Policies"
            />
          </div>
        </div>

        {/* Logout */}
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="p-2 hover:bg-[#FBE9E9]">
            <SettingItem
              icon={<LogOut className="w-5 h-5 text-[#DC2828] text-critical" />}
              label="Logout"
              variant="danger"
            />
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground py-4">
          Janwani v1.0.0 • Made with ❤️ for Citizens
        </p>
      </div>
    </MobileLayout>
  );
};

export default Profile;
