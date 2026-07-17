import React from 'react';
import {
  Clock,
  User,
  Tag,
  CheckCircle2,
  Trash2,
  Edit3,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { Badge } from './ui/Badge.jsx';
import { Button } from './ui/Button.jsx';
import { Card } from './ui/Card.jsx';

const StatusBadge = ({ status }) => {
  const map = {
    Pending: { variant: 'warning', label: 'Under Review' },
    'In Progress': { variant: 'primary', label: 'In Progress' },
    Resolved: { variant: 'success', label: 'Resolved' },
  };

  const current = map[status] || { variant: 'default', label: status };

  return (
    <Badge variant={current.variant} size="sm" dot>
      {current.label}
    </Badge>
  );
};

const ComplaintCard = ({
  complaint,
  isAdmin = false,
  onStatusChange,
  onDelete,
}) => {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card hover className="overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[var(--border-color)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-secondary)] text-[var(--text-muted)] border border-[var(--border-color)]">
              #{complaint._id ? complaint._id.slice(-6).toUpperCase() : 'TKT'}
            </span>
            <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight">
              {complaint.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-[var(--text-secondary)]">
            {/* Category */}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--surface-secondary)] text-[var(--text-primary)] font-medium text-[11px] border border-[var(--border-color)]">
              <Tag className="w-3 h-3 text-[var(--text-muted)]" />
              {complaint.category}
            </span>

            {/* Submitted Date */}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--surface-secondary)]/50 text-[var(--text-secondary)] text-[11px] border border-[var(--border-color)]">
              <Clock className="w-3 h-3 text-[var(--text-muted)]" />
              {formatDate(complaint.createdAt)}
            </span>

            {/* User details for admin */}
            {isAdmin && complaint.submittedBy && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[var(--surface-secondary)] text-[var(--text-primary)] font-medium text-[11px] border border-[var(--border-color)]">
                <User className="w-3 h-3 text-[var(--text-muted)]" />
                <span>{complaint.submittedBy.name}</span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">({complaint.submittedBy.email})</span>
              </span>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <StatusBadge status={complaint.status} />
        </div>
      </div>

      {/* Description */}
      <p className="mt-3.5 text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">
        {complaint.description}
      </p>

      {/* Resolution Note if present */}
      {complaint.resolutionNote && (
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#7CE3C3]/10 via-[#7CE3C3]/5 to-transparent border border-[#7CE3C3]/30 text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-[#7CE3C3]/20 flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0A5C43] dark:text-[#7CE3C3]" />
          </div>
          <div className="space-y-0.5">
            <div className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
              <span>Verified Resolution</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7CE3C3]/20 text-[#0A5C43] dark:text-[#7CE3C3]">Official</span>
            </div>
            <p className="leading-relaxed text-[var(--text-secondary)]">{complaint.resolutionNote}</p>
          </div>
        </div>
      )}

      {/* Status History Timeline */}
      {complaint.statusHistory && complaint.statusHistory.length > 0 && (
        <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
          <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5 flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            <span>Audit History & Lifecycle</span>
          </div>
          <div className="space-y-2.5 pl-3 border-l-2 border-[var(--border-color)] ml-1">
            {complaint.statusHistory.map((entry, idx) => (
              <div key={idx} className="relative pl-3 text-xs">
                <div className="absolute -left-[18px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--action-primary)] ring-4 ring-[var(--surface-card)]" />
                <div className="flex items-center gap-2">
                  <StatusBadge status={entry.status} />
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {formatDate(entry.changedAt)}
                  </span>
                </div>
                {entry.note && (
                  <p className="mt-1 text-xs text-[var(--text-secondary)] leading-normal">
                    {entry.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-end gap-2">
        {isAdmin && onStatusChange && (
          <Button
            size="sm"
            variant="primary"
            leftIcon={<Edit3 className="w-3.5 h-3.5" />}
            onClick={() => onStatusChange(complaint._id, complaint.status)}
          >
            Update Status
          </Button>
        )}
        {onDelete && (
          <Button
            size="sm"
            variant="ghost"
            leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
            onClick={() => onDelete(complaint._id, complaint.title)}
            className="hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
          >
            Delete
          </Button>
        )}
      </div>
    </Card>
  );
};

export { StatusBadge, ComplaintCard };
export default ComplaintCard;
