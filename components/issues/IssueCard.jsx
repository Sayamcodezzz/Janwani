'use client';

import { ChevronRight, Clock, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  issueTypeLabels,
  issueTypeIcons,
  statusColors,
  statusLabels,
} from '@/types/issue';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

const IssueCard = ({ issue }) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/issue/${issue.id}`)}
      className="w-full flex gap-3 p-3 bg-card rounded-xl shadow-card transition-all duration-200 hover:shadow-soft active:scale-[0.98] text-left"
    >
      <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden flex-shrink-0">
        <img
          src={issue.images[0]}
          alt={issueTypeLabels[issue.type]}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-base">
              {issueTypeIcons[issue.type]}
            </span>
            <h3 className="font-semibold text-sm truncate">
              {issueTypeLabels[issue.type]}
            </h3>
          </div>

          <span
            className={cn(
              'px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap',
              statusColors[issue.status]
            )}
          >
            {statusLabels[issue.status]}
          </span>
        </div>

        <div className="flex items-center gap-1 mt-1 text-muted-foreground">
          <MapPin className="w-3 h-3" />
          <p className="text-xs truncate">
            {issue.location.address}
          </p>
        </div>

        <div className="flex items-center gap-1 mt-1 text-muted-foreground">
          <Clock className="w-3 h-3" />
          <p className="text-xs">
            {formatDistanceToNow(issue.createdAt, {
              addSuffix: true,
            })}
          </p>
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-muted-foreground self-center flex-shrink-0" />
    </button>
  );
};

export default IssueCard;
