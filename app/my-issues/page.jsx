"use client";

import { useState } from "react";
import MobileLayout from "@/components/layout/MobileLayout";
import IssueCard from "@/components/issues/IssueCard";
import { mockIssues } from "@/data/mockData";
import { statusLabels } from "@/types/issue";
import { cn } from "@/lib/utils";
import { FileText } from "lucide-react";

const statusFilters = [
  "all",
  "submitted",
  "viewed",
  "in_progress",
  "resolved",
];

const MyIssues = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const userIssues = mockIssues.filter(
    (issue) => issue.userId === "user-001"
  );

  const filteredIssues =
    activeFilter === "all"
      ? userIssues
      : userIssues.filter(
          (issue) => issue.status === activeFilter
        );

  return (
    <MobileLayout>
      <div className="p-4 space-y-4 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-foreground">
            My Issues
          </h2>
          <p className="text-sm text-muted-foreground">
            Track all your reported issues
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {filter === "all"
                ? "All"
                : statusLabels[filter]}
            </button>
          ))}
        </div>

        {/* Issues List */}
        {filteredIssues.length > 0 ? (
          <div className="space-y-3">
            {filteredIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">
              No issues found
            </h3>
            <p className="text-sm text-muted-foreground">
              {activeFilter === "all"
                ? "You haven't reported any issues yet"
                : `No ${statusLabels[activeFilter].toLowerCase()} issues`}
            </p>
          </div>
        )}

        {/* Stats Summary */}
        {userIssues.length > 0 && (
          <div className="p-4 bg-card rounded-xl shadow-card">
            <h4 className="font-medium mb-3">Summary</h4>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <span className="text-lg font-bold text-foreground">
                  {userIssues.length}
                </span>
                <p className="text-[10px] text-muted-foreground">
                  Total
                </p>
              </div>
              <div>
                <span className="text-lg font-bold text-muted-foreground">
                  {
                    userIssues.filter(
                      (i) =>
                        i.status === "submitted" ||
                        i.status === "viewed"
                    ).length
                  }
                </span>
                <p className="text-[10px] text-muted-foreground">
                  Pending
                </p>
              </div>
              <div>
                <span className="text-lg font-bold text-warning">
                  {
                    userIssues.filter(
                      (i) => i.status === "in_progress"
                    ).length
                  }
                </span>
                <p className="text-[10px] text-muted-foreground">
                  In Progress
                </p>
              </div>
              <div>
                <span className="text-lg font-bold text-success">
                  {
                    userIssues.filter(
                      (i) => i.status === "resolved"
                    ).length
                  }
                </span>
                <p className="text-[10px] text-muted-foreground">
                  Resolved
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default MyIssues;
