import React, { useState } from 'react';
import {
  Clock,
  User,
  Tag,
  CheckCircle2,
  Trash2,
  Edit3,
  Calendar,
  AlertCircle,
  Paperclip,
  Image as ImageIcon,
  Film,
  ExternalLink,
  ArrowBigUp,
  Flame,
} from 'lucide-react';
import { Badge } from './ui/Badge.jsx';
import { Button } from './ui/Button.jsx';
import { Card } from './ui/Card.jsx';
import { Modal } from './ui/Modal.jsx';

const resolveMediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const apiBase = import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL;
  if (apiBase && (apiBase.startsWith('http://') || apiBase.startsWith('https://'))) {
    const origin = apiBase.replace(/\/api\/?$/, '');
    return `${origin}${url}`;
  }
  return url;
};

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

const PriorityBadge = ({ priority = 'Normal' }) => {
  const map = {
    Urgent: { variant: 'danger', label: 'Urgent Priority' },
    High: { variant: 'warning', label: 'High Priority' },
    Normal: { variant: 'default', label: 'Normal Priority' },
  };
  const current = map[priority] || map.Normal;
  return (
    <Badge variant={current.variant} size="sm">
      {priority === 'Urgent' && <Flame className="w-3 h-3 mr-1 inline" />}
      {current.label}
    </Badge>
  );
};

const ComplaintCard = ({
  complaint,
  isAdmin = false,
  currentUserId,
  onUpvote,
  onStatusChange,
  onDelete,
}) => {
  const [previewAttachment, setPreviewAttachment] = useState(null);
  const [upvoting, setUpvoting] = useState(false);

  const upvotes = Array.isArray(complaint.upvotes) ? complaint.upvotes : [];
  const upvoteCount = complaint.upvoteCount ?? upvotes.length;
  const hasUpvoted = Boolean(currentUserId && upvotes.includes(currentUserId));
  const submittedById = complaint.submittedBy?._id || complaint.submittedBy?.id;
  const isOwner = Boolean(currentUserId && submittedById === currentUserId);

  const handleUpvoteClick = async () => {
    if (!onUpvote || upvoting || isOwner) return;
    setUpvoting(true);
    try {
      await onUpvote(complaint._id || complaint.id);
    } finally {
      setUpvoting(false);
    }
  };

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

            {/* Submitter details */}
            {complaint.submittedBy && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[var(--surface-secondary)] text-[var(--text-primary)] font-medium text-[11px] border border-[var(--border-color)]">
                <User className="w-3 h-3 text-[var(--text-muted)]" />
                <span>{isOwner ? 'You' : complaint.submittedBy.name}</span>
                {isAdmin && (
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">({complaint.submittedBy.email})</span>
                )}
              </span>
            )}
          </div>
        </div>

        <div className="shrink-0 flex flex-wrap items-center gap-1.5">
          <PriorityBadge priority={complaint.priority} />
          <StatusBadge status={complaint.status} />
        </div>
      </div>

      {/* Description */}
      <p className="mt-3.5 text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">
        {complaint.description}
      </p>

      {/* Media Attachments */}
      {complaint.attachments && complaint.attachments.length > 0 && (
        <div className="mt-4 pt-3 border-t border-[var(--border-color)] space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1.5">
            <Paperclip className="w-3.5 h-3.5" />
            <span>Attached Evidence ({complaint.attachments.length})</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {complaint.attachments.map((att, idx) => {
              const src = resolveMediaUrl(att.url);
              const isVideo = att.type === 'video' || att.mimeType?.startsWith('video/');
              return (
                <div
                  key={`${src}-${idx}`}
                  className="rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface-secondary)]/40"
                >
                  {isVideo ? (
                    <video
                      src={src}
                      controls
                      preload="metadata"
                      className="w-full h-32 object-cover bg-black"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewAttachment({ ...att, src })}
                      className="block w-full h-32 overflow-hidden cursor-pointer group focus:outline-none"
                      title={att.name || 'View photo'}
                    >
                      <img
                        src={src}
                        alt={att.name || `Attachment ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </button>
                  )}
                  <div className="px-2 py-1 flex items-center justify-between gap-1 text-[10px] text-[var(--text-secondary)] bg-[var(--surface-card)] border-t border-[var(--border-color)]">
                    <span className="flex items-center gap-1 truncate">
                      {isVideo ? (
                        <Film className="w-3 h-3 shrink-0 text-[var(--action-primary)]" />
                      ) : (
                        <ImageIcon className="w-3 h-3 shrink-0 text-[var(--action-primary)]" />
                      )}
                      <span className="truncate">{att.name || (isVideo ? 'Video' : 'Photo')}</span>
                    </span>
                    <a
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--action-primary)] shrink-0"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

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
      <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
        <div>
          {!isAdmin && onUpvote ? (
            <button
              type="button"
              onClick={handleUpvoteClick}
              disabled={isOwner || upvoting}
              title={
                isOwner
                  ? 'Other students can upvote your grievance to raise its priority'
                  : hasUpvoted
                    ? 'Remove your upvote'
                    : 'Upvote to raise priority'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                isOwner
                  ? 'bg-[var(--surface-secondary)]/50 text-[var(--text-muted)] border-[var(--border-color)] cursor-not-allowed'
                  : hasUpvoted
                    ? 'bg-[var(--action-primary)] text-[var(--text-primary)] border-[var(--action-primary)] shadow-2xs cursor-pointer'
                    : 'bg-[var(--surface-secondary)]/60 text-[var(--text-primary)] border-[var(--border-color)] hover:border-[var(--action-primary)] cursor-pointer'
              }`}
            >
              <ArrowBigUp className={`w-4 h-4 ${hasUpvoted ? 'fill-current' : ''}`} />
              <span>{isOwner ? 'Upvotes' : hasUpvoted ? 'Upvoted' : 'Upvote'}</span>
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-md bg-black/10 dark:bg-white/15">
                {upvoteCount}
              </span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--surface-secondary)]/60 text-[var(--text-secondary)] border border-[var(--border-color)]">
              <ArrowBigUp className="w-4 h-4 text-[var(--action-primary)]" />
              <span className="font-mono font-semibold text-[var(--text-primary)]">{upvoteCount}</span>
              <span>{upvoteCount === 1 ? 'upvote' : 'upvotes'}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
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
      </div>

      <Modal
        isOpen={!!previewAttachment}
        onClose={() => setPreviewAttachment(null)}
        title={previewAttachment?.name || 'Attached Photo'}
        maxWidth="max-w-3xl"
      >
        {previewAttachment && (
          <div className="space-y-3">
            <img
              src={previewAttachment.src}
              alt={previewAttachment.name || 'Attachment preview'}
              className="w-full max-h-[70vh] object-contain rounded-xl bg-black/5"
            />
            <div className="flex justify-end">
              <a
                href={previewAttachment.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--action-primary)] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open original
              </a>
            </div>
          </div>
        )}
      </Modal>
    </Card>
  );
};

export { StatusBadge, ComplaintCard };
export default ComplaintCard;
