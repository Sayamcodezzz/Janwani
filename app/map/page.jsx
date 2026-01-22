"use client";

import { useState } from "react";
import { Filter, Settings } from "lucide-react";

import MobileLayout from "@/components/layout/MobileLayout";
import { Button } from "@/components/ui/button";
import { mockIssues } from "@/data/mockData";
import { issueTypeLabels, statusLabels } from "@/types/issue";
import { cn } from "@/lib/utils";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import MapboxMap from "@/components/map/MapboxMap";
import MapboxTokenInput from "@/components/map/MapboxTokenInput";
import { useMapboxToken } from "@/hooks/useMapboxToken";
import { toast } from "sonner";

const MapView = () => {
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [filters, setFilters] = useState({
    types: [],
    statuses: [],
  });

  const { token, saveToken, clearToken, hasToken, isLoading } =
    useMapboxToken();

  const filteredIssues = mockIssues.filter((issue) => {
    if (
      filters.types.length &&
      !filters.types.includes(issue.type)
    )
      return false;

    if (
      filters.statuses.length &&
      !filters.statuses.includes(issue.status)
    )
      return false;

    return true;
  });

  const toggleTypeFilter = (type) => {
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  const toggleStatusFilter = (status) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  };

  const handleTokenSubmit = (newToken) => {
    saveToken(newToken);
    toast.success("Mapbox token saved! Loading map...");
  };

  const handleClearToken = () => {
    clearToken();
    toast.success("Mapbox token cleared");
  };

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
          <div className="animate-pulse text-muted-foreground">
            Loading...
          </div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <div className="relative h-[calc(100vh-8rem)]">
        {!hasToken ? (
          <MapboxTokenInput
            onTokenSubmit={handleTokenSubmit}
          />
        ) : (
          <>
            <MapboxMap
              issues={filteredIssues}
              accessToken={token}
              onIssueSelect={setSelectedIssue}
              selectedIssue={selectedIssue}
            />

            {/* Legend */}
            <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm rounded-xl p-3 shadow-card z-10">
              <h4 className="text-xs font-semibold mb-2">
                Priority
              </h4>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-critical" />
                  <span className="text-[10px] text-muted-foreground">
                    Critical
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-[10px] text-muted-foreground">
                    High
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-[10px] text-muted-foreground">
                    Medium
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted" />
                  <span className="text-[10px] text-muted-foreground">
                    Low
                  </span>
                </div>
              </div>
            </div>

            {/* Clear Token */}
            <Button
              variant="secondary"
              size="icon"
              className="absolute bottom-4 right-4 shadow-card z-10"
              onClick={handleClearToken}
            >
              <Settings className="w-5 h-5" />
            </Button>

            {/* Filter Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute top-24 right-4 shadow-card z-10"
                >
                  <Filter className="w-5 h-5" />
                  {(filters.types.length > 0 ||
                    filters.statuses.length > 0) && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                      {filters.types.length +
                        filters.statuses.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>

              <SheetContent
                side="bottom"
                className="rounded-t-2xl"
              >
                <SheetHeader>
                  <SheetTitle>Filter Issues</SheetTitle>
                </SheetHeader>

                <div className="space-y-5 mt-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Issue Type
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(issueTypeLabels).map(
                        (type) => (
                          <button
                            key={type}
                            onClick={() =>
                              toggleTypeFilter(type)
                            }
                            className={cn(
                              "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                              filters.types.includes(type)
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {issueTypeLabels[type]}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Status
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(statusLabels).map(
                        (status) => (
                          <button
                            key={status}
                            onClick={() =>
                              toggleStatusFilter(status)
                            }
                            className={cn(
                              "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                              filters.statuses.includes(
                                status
                              )
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {statusLabels[status]}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      setFilters({
                        types: [],
                        statuses: [],
                      })
                    }
                  >
                    Clear All Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </>
        )}
      </div>
    </MobileLayout>
  );
};

export default MapView;
