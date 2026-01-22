"use client";

import { ArrowLeft, MapPin, Clock, Building2, AlertCircle, CheckCircle } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { format, differenceInDays } from "date-fns";

import MobileLayout from "@/components/layout/MobileLayout";
import { Button } from "@/components/ui/button";
import StatusTracker from "@/components/issues/StatusTracker";
import TimelineItem from "@/components/issues/TimelineItem";
import { mockIssues } from "@/data/mockData";
import { issueTypeLabels, issueTypeIcons } from "@/types/issue";
import { cn } from "@/lib/utils";

export default function IssueDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const issue = mockIssues.find((i) => i.id === id);

  /* ---------------- not found ---------------- */
  if (!issue) {
    return (
      <MobileLayout showNav={false}>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center p-4">
          <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-semibold text-lg mb-2">Issue Not Found</h2>
          <p className="text-sm text-muted-foreground mb-4">
            The issue you're looking for doesn't exist
          </p>
          <Button onClick={() => router.push("/my-issues")}>
            Go to My Issues
          </Button>
        </div>
      </MobileLayout>
    );
  }

  /* ---------------- SLA logic ---------------- */
  const daysReported = differenceInDays(new Date(), issue.createdAt);
  const isDelayed =
    issue.expectedResolutionDays &&
    daysReported > issue.expectedResolutionDays &&
    issue.status !== "resolved";

  /* ---------------- render ---------------- */
  return (
    <MobileLayout showNav={false}>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center h-14 px-4">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="ml-3">
            <h1 className="font-semibold text-sm">{issue.id}</h1>
            <p className="text-[10px] text-muted-foreground">
              {issueTypeLabels[issue.type]}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5 pb-8 animate-fade-in">

        {/* Image */}
        <div className="relative rounded-xl overflow-hidden h-48 bg-muted">
          <img
            src={issue.images[0]}
            alt={issueTypeLabels[issue.type]}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
            <span>{issueTypeIcons[issue.type]}</span>
            <span className="text-xs font-medium">
              {issueTypeLabels[issue.type]}
            </span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-3 p-3 bg-card rounded-xl shadow-card">
          <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">
              {issue.location.address}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Reported on{" "}
              {format(issue.createdAt, "dd MMM yyyy, h:mm a")}
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="p-4 bg-card rounded-xl shadow-card">
          <h3 className="font-semibold mb-4">Status</h3>
          <StatusTracker currentStatus={issue.status} />
        </div>

        {/* SLA */}
        <div
          className={cn(
            "p-4 rounded-xl border",
            isDelayed
              ? "bg-warning/10 border-warning/20"
              : "bg-success/10 border-success/20"
          )}
        >
          <div className="flex items-start gap-3">
            {isDelayed ? (
              <Clock className="w-5 h-5 text-warning flex-shrink-0" />
            ) : (
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
            )}
            <div>
              <h4
                className={cn(
                  "font-medium text-sm",
                  isDelayed ? "text-warning" : "text-success"
                )}
              >
                {isDelayed ? "Resolution Delayed" : "On Track"}
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Expected resolution: {issue.expectedResolutionDays} days •
                {isDelayed
                  ? ` Delayed by ${
                      daysReported -
                      (issue.expectedResolutionDays || 0)
                    } days`
                  : ` ${
                      issue.expectedResolutionDays - daysReported
                    } days remaining`}
              </p>
            </div>
          </div>
        </div>

        {/* Department */}
        {issue.department && (
          <div className="flex items-center gap-3 p-3 bg-card rounded-xl shadow-card">
            <Building2 className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">
                Assigned to
              </p>
              <p className="text-sm font-medium">
                {issue.department}
              </p>
            </div>
          </div>
        )}

        {/* AI Confidence */}
        {issue.aiConfidence && (
          <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
            <div className="flex items-center justify-between">
              <span className="text-sm">🤖 AI Detection</span>
              <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">
                {Math.round(issue.aiConfidence * 100)}% confidence
              </span>
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="bg-card rounded-xl shadow-card p-4">
          <h3 className="font-semibold mb-4">Activity Timeline</h3>
          <div>
            {issue.timeline.map((event, index) => (
              <TimelineItem
                key={event.id}
                event={event}
                isLast={index === issue.timeline.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Resolution Proof */}
        {issue.status === "resolved" && issue.resolvedImage && (
          <div className="bg-card rounded-xl shadow-card p-4">
            <h3 className="font-semibold mb-3">Resolution Proof</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Before
                </p>
                <img
                  src={issue.images[0]}
                  alt="Before"
                  className="w-full h-24 object-cover rounded-lg"
                />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  After
                </p>
                <img
                  src={issue.resolvedImage}
                  alt="After"
                  className="w-full h-24 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => router.push("/my-issues")}
          >
            Back to My Issues
          </Button>
          <Button variant="secondary" className="flex-1">
            Share Issue
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
