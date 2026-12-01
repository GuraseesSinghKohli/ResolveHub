import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Layers,
  FileText,
  RefreshCw,
  Upload,
  X,
  Image as ImageIcon,
  Film,
} from 'lucide-react';
import API from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { ComplaintCard } from '../components/ComplaintCard.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';

const CATEGORIES = [
  'Hostel & Mess',
  'Academics & Examination',
  'Library & Study Spaces',
  'Campus Facilities & Civil',
  'IT Services & WiFi',
  'Security & Transport',
  'General Administration',
  'Other',
];

const MAX_MEDIA_FILES = 5;
const MAX_MEDIA_SIZE_BYTES = 50 * 1024 * 1024;

const UserDashboard = () => {
  const { userInfo } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFormModal, setShowFormModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [isDraggingMedia, setIsDraggingMedia] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('All');
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'mine'
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/complaints');
      setComplaints(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load your complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const addMediaFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const remainingSlots = MAX_MEDIA_FILES - mediaFiles.length;
    if (remainingSlots <= 0) {
      toast.warning(`You can attach up to ${MAX_MEDIA_FILES} photos or videos.`);
      return;
    }

    const accepted = [];
    for (const file of incoming) {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        toast.warning(`"${file.name}" is not a supported photo or video.`);
        continue;
      }
      if (file.size > MAX_MEDIA_SIZE_BYTES) {
        toast.warning(`"${file.name}" exceeds the 50 MB size limit.`);
        continue;
      }
      if (accepted.length >= remainingSlots) {
        toast.warning(`Only ${MAX_MEDIA_FILES} files can be attached per grievance.`);
        break;
      }
      accepted.push({
        file,
        previewUrl: URL.createObjectURL(file),
        type: file.type.startsWith('video/') ? 'video' : 'image',
      });
    }

    if (accepted.length > 0) {
      setMediaFiles((prev) => [...prev, ...accepted]);
    }
  };

  const removeMediaFile = (index) => {
    setMediaFiles((prev) => {
      const target = prev[index];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const clearMediaFiles = () => {
    setMediaFiles((prev) => {
      prev.forEach((item) => {
        if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
      });
      return [];
    });
  };

  const closeFormModal = () => {
    clearMediaFiles();
    setShowFormModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !category) {
      toast.warning('Please fill in all required fields');
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      formData.append('category', category);
      mediaFiles.forEach((item) => {
        formData.append('media', item.file);
      });

      await API.post('/complaints', formData);
      toast.success('Grievance logged and routed to administration');
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0]);
      clearMediaFiles();
      setShowFormModal(false);
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to log grievance');
    } finally {
      setSubmitting(false);
    }
  };

  const openDeleteModal = (complaintId, complaintTitle) => {
    setDeleteModal({ id: complaintId, title: complaintTitle });
  };

  const handleDelete = async () => {
    if (!deleteModal) return;
    setDeleting(true);
    try {
      await API.delete(`/complaints/${deleteModal.id}`);
      toast.success('Grievance report removed');
      setDeleteModal(null);
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete grievance');
    } finally {
      setDeleting(false);
    }
  };

  const computeClientPriority = (count) => {
    if (count >= 6) return 'Urgent';
    if (count >= 3) return 'High';
    return 'Normal';
  };

  const handleUpvote = async (complaintId) => {
    if (!currentUserId) return;
    const previousComplaints = complaints;

    // Optimistic update for instant feedback
    setComplaints((prev) =>
      prev.map((item) => {
        if ((item._id || item.id) !== complaintId) return item;
        const currentUpvotes = Array.isArray(item.upvotes) ? item.upvotes : [];
        const hasUpvoted = currentUpvotes.includes(currentUserId);
        const nextUpvotes = hasUpvoted
          ? currentUpvotes.filter((uid) => uid !== currentUserId)
          : [...currentUpvotes, currentUserId];
        return {
          ...item,
          upvotes: nextUpvotes,
          upvoteCount: nextUpvotes.length,
          priority: computeClientPriority(nextUpvotes.length),
        };
      })
    );

    try {
      const { data: updated } = await API.post(`/complaints/${complaintId}/upvote`);
      setComplaints((prev) =>
        prev.map((item) =>
          (item._id || item.id) === complaintId
            ? {
                ...item,
                upvotes: updated.upvotes,
                upvoteCount: updated.upvoteCount,
                priority: updated.priority,
              }
            : item
        )
      );
    } catch (error) {
      setComplaints(previousComplaints);
      toast.error(error.response?.data?.message || 'Failed to update upvote');
    }
  };

  const currentUserId = userInfo?._id || userInfo?.id;

  const scopedComplaints =
    scopeFilter === 'mine'
      ? complaints.filter(
          (c) => (c.submittedBy?._id || c.submittedBy?.id) === currentUserId
        )
      : complaints;

  const filteredComplaints = scopedComplaints.filter((c) => {
    const matchesFilter = filter === 'All' || c.status === filter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: scopedComplaints.length,
    pending: scopedComplaints.filter((c) => c.status === 'Pending').length,
    progress: scopedComplaints.filter((c) => c.status === 'In Progress').length,
    resolved: scopedComplaints.filter((c) => c.status === 'Resolved').length,
  };

  const resolutionRate =
    stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

  return (
    <div className="py-4 sm:py-6 space-y-6">
      {/* 2-Column Vertical Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Vertical Sidebar / Control Center (Sticky) */}
        <aside className="lg:col-span-4 xl:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* User Profile & Quick Action Card */}
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-semibold text-[var(--text-primary)] truncate">
                    {userInfo?.name}
                  </h1>
                  <Badge variant="primary" size="sm">
                    Student
                  </Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  GNDEC · Computer Science & Engineering
                </p>
                <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                  {userInfo?.email}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                aria-label="Refresh complaints"
                className="p-2"
                onClick={fetchComplaints}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
              </Button>
            </div>

            <Button
              variant="primary"
              size="md"
              className="w-full justify-center"
              leftIcon={<Plus className="w-4 h-4" strokeWidth={1.5} />}
              onClick={() => setShowFormModal(true)}
            >
              Submit new grievance
            </Button>
          </div>

          {/* Combined Grievance Overview & Status Filter */}
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-color)]">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Grievance overview
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
                {stats.resolved}/{stats.total} resolved
              </span>
            </div>

            <div className="space-y-1.5">
              {[
                {
                  id: 'All',
                  title: 'Total logged',
                  subtitle: 'All submitted cases',
                  count: stats.total,
                  icon: <Layers className="w-4 h-4" strokeWidth={1.5} />,
                  idleClass: 'bg-[var(--page-bg)] border-[var(--border-color)] hover:bg-[var(--surface-secondary)]/60',
                  activeClass: 'bg-[var(--surface-secondary)] border-[var(--text-primary)]/40',
                  iconClass: 'bg-[var(--surface-card)] text-[var(--text-secondary)] border-[var(--border-color)]',
                  titleClass: 'text-[var(--text-primary)]',
                  countClass: 'text-[var(--text-primary)]',
                  dotClass: 'bg-[var(--text-primary)]',
                },
                {
                  id: 'Pending',
                  title: 'Under review',
                  subtitle: 'Awaiting admin review',
                  count: stats.pending,
                  icon: <Clock className="w-4 h-4" strokeWidth={1.5} />,
                  idleClass: 'bg-amber-500/[0.05] border-amber-500/20 hover:bg-amber-500/[0.09]',
                  activeClass: 'bg-amber-500/[0.11] border-amber-600/50 dark:border-amber-400/50',
                  iconClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/25',
                  titleClass: 'text-amber-900 dark:text-amber-200',
                  countClass: 'text-amber-800 dark:text-amber-300',
                  dotClass: 'bg-amber-600 dark:bg-amber-400',
                },
                {
                  id: 'In Progress',
                  title: 'In progress',
                  subtitle: 'Active redressal',
                  count: stats.progress,
                  icon: <AlertCircle className="w-4 h-4" strokeWidth={1.5} />,
                  idleClass: 'bg-sky-500/[0.05] border-sky-500/20 hover:bg-sky-500/[0.09]',
                  activeClass: 'bg-sky-500/[0.11] border-sky-600/50 dark:border-sky-400/50',
                  iconClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/25',
                  titleClass: 'text-sky-900 dark:text-sky-200',
                  countClass: 'text-sky-800 dark:text-sky-300',
                  dotClass: 'bg-sky-600 dark:bg-sky-400',
                },
                {
                  id: 'Resolved',
                  title: 'Resolved',
                  subtitle: 'Confirmed & closed',
                  count: stats.resolved,
                  icon: <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />,
                  idleClass: 'bg-emerald-500/[0.05] border-emerald-500/20 hover:bg-emerald-500/[0.09]',
                  activeClass: 'bg-emerald-500/[0.11] border-emerald-600/50 dark:border-emerald-400/50',
                  iconClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/25',
                  titleClass: 'text-emerald-900 dark:text-emerald-200',
                  countClass: 'text-emerald-800 dark:text-emerald-300',
                  dotClass: 'bg-emerald-600 dark:bg-emerald-400',
                },
              ].map((item) => {
                const isActive = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`w-full px-3 py-2.5 rounded-lg border flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isActive ? item.activeClass : item.idleClass
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-md flex items-center justify-center border ${item.iconClass}`}>
                        {item.icon}
                      </div>
                      <div>
                        <div className={`text-xs font-medium flex items-center gap-1.5 ${item.titleClass}`}>
                          <span>{item.title}</span>
                          {isActive && (
                            <span className={`w-1.5 h-1.5 rounded-full ${item.dotClass}`} />
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">{item.subtitle}</div>
                      </div>
                    </div>
                    <span className={`text-base font-semibold tabular-nums ${item.countClass}`}>
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Resolution Progress Bar */}
            {stats.total > 0 && (
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[var(--text-secondary)]">Resolution rate</span>
                  <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                    {resolutionRate}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--surface-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#115E59] dark:bg-[#2DD4BF] transition-[width] duration-300"
                    style={{ width: `${resolutionRate}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Column: Main Grievance Feed Workspace */}
        <main className="lg:col-span-8 xl:col-span-8 space-y-4">
          {/* Search & Active Filters Bar */}
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-2.5" strokeWidth={1.5} />
                <input
                  id="student-search-grievances"
                  name="search"
                  type="text"
                  placeholder="Search grievances"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-[var(--page-bg)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--focus-ring)] focus:ring-1 focus:ring-[var(--focus-ring)] transition-colors"
                  aria-label="Search grievances"
                />
              </div>
              <div className="inline-flex rounded-lg bg-[var(--page-bg)] p-1 border border-[var(--border-color)] shrink-0">
                <button
                  type="button"
                  onClick={() => setScopeFilter('all')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    scopeFilter === 'all'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All campus
                </button>
                <button
                  type="button"
                  onClick={() => setScopeFilter('mine')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    scopeFilter === 'mine'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  My submissions
                </button>
              </div>
            </div>

            {/* Active Filter Indicators */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <span>Showing:</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {filter === 'All' ? 'All Grievances' : filter === 'Pending' ? 'Under Review' : filter}
                </span>
                {searchQuery && (
                  <>
                    <span>matching</span>
                    <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--text-primary)]">
                      "{searchQuery}"
                    </span>
                  </>
                )}
                <span className="text-[var(--text-muted)]">
                  ({filteredComplaints.length} {filteredComplaints.length === 1 ? 'ticket' : 'tickets'})
                </span>
              </div>

              {(filter !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setFilter('All');
                    setSearchQuery('');
                  }}
                  className="text-xs text-[var(--action-primary)] hover:underline font-medium cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Grievances Feed List */}
          <div className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-32 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] animate-pulse"
                  />
                ))}
              </div>
            ) : filteredComplaints.length === 0 ? (
              <EmptyState
                icon={<FileText className="w-6 h-6 text-[var(--text-muted)]" />}
                title={complaints.length === 0 ? 'No Grievances Filed Yet' : 'No Matching Grievances'}
                description={
                  complaints.length === 0
                    ? 'Whenever you encounter facility, hostel, or academic issues on campus, file a grievance here for swift resolution.'
                    : 'Try clearing your search query or switching the status filter.'
                }
                action={
                  complaints.length === 0 && (
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={<Plus className="w-4 h-4" />}
                      onClick={() => setShowFormModal(true)}
                    >
                      Submit Your First Grievance
                    </Button>
                  )
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredComplaints.map((item) => {
                  const isOwner =
                    (item.submittedBy?._id || item.submittedBy?.id) === currentUserId;
                  return (
                    <ComplaintCard
                      key={item._id}
                      complaint={item}
                      isAdmin={false}
                      currentUserId={currentUserId}
                      onUpvote={handleUpvote}
                      onDelete={isOwner ? openDeleteModal : undefined}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* New Grievance Modal */}
      <Modal
        isOpen={showFormModal}
        onClose={closeFormModal}
        title="Submit Campus Grievance"
        description="Provide details below to route your issue directly to the concerned department."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="complaint-title"
              className="text-xs font-semibold text-[var(--text-primary)]"
            >
              Grievance Title
            </label>
            <input
              id="complaint-title"
              name="title"
              type="text"
              placeholder="e.g. Broken study table in Hostel 1, Room 204"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-1 focus:ring-[var(--action-primary)] transition"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="complaint-category"
              className="text-xs font-semibold text-[var(--text-primary)]"
            >
              Campus Category
            </label>
            <select
              id="complaint-category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-1 focus:ring-[var(--action-primary)] transition cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="complaint-description"
              className="text-xs font-semibold text-[var(--text-primary)]"
            >
              Detailed Description & Location
            </label>
            <textarea
              id="complaint-description"
              name="description"
              rows={4}
              placeholder="Please explain the issue, exact block/room location, and how long it has been persisting..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-1 focus:ring-[var(--action-primary)] transition resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="complaint-media"
                className="text-xs font-semibold text-[var(--text-primary)]"
              >
                Photos or Videos (Optional)
              </label>
              <span className="text-[11px] text-[var(--text-muted)]">
                {mediaFiles.length}/{MAX_MEDIA_FILES} attached · Max 50 MB each
              </span>
            </div>

            <label
              htmlFor="complaint-media"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingMedia(true);
              }}
              onDragLeave={() => setIsDraggingMedia(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingMedia(false);
                addMediaFiles(e.dataTransfer.files);
              }}
              className={`flex flex-col items-center justify-center gap-1.5 px-4 py-4 rounded-xl border-2 border-dashed transition cursor-pointer text-center ${
                isDraggingMedia
                  ? 'border-[var(--action-primary)] bg-[var(--action-primary)]/5'
                  : 'border-[var(--border-color)] bg-[var(--surface-secondary)]/30 hover:border-[var(--action-primary)]/60 hover:bg-[var(--surface-secondary)]/60'
              }`}
            >
              <Upload className="w-5 h-5 text-[var(--action-primary)]" />
              <div className="text-xs font-medium text-[var(--text-primary)]">
                Click to upload or drag & drop photos/videos
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                Supports JPG, PNG, WebP, MP4, MOV, WebM
              </div>
              <input
                id="complaint-media"
                name="media"
                type="file"
                accept="image/*,video/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  addMediaFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </label>

            {mediaFiles.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                {mediaFiles.map((item, idx) => (
                  <div
                    key={`${item.file.name}-${idx}`}
                    className="relative group rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface-secondary)]/40"
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.previewUrl}
                        className="w-full h-24 object-cover"
                        muted
                        playsInline
                      />
                    ) : (
                      <img
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="w-full h-24 object-cover"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => removeMediaFile(idx)}
                      aria-label={`Remove ${item.file.name}`}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-600 transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="px-2 py-1 flex items-center gap-1 text-[10px] text-[var(--text-secondary)] bg-[var(--surface-card)]/90 border-t border-[var(--border-color)] truncate">
                      {item.type === 'video' ? (
                        <Film className="w-3 h-3 shrink-0 text-[var(--action-primary)]" />
                      ) : (
                        <ImageIcon className="w-3 h-3 shrink-0 text-[var(--action-primary)]" />
                      )}
                      <span className="truncate">{item.file.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button
              type="button"
              variant="secondary"
              onClick={closeFormModal}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={submitting}
              loadingText="Submitting..."
            >
              Submit Grievance
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Confirm Deletion"
        description="Are you sure you want to withdraw this grievance?"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Grievance:{' '}
            <span className="font-semibold text-[var(--text-primary)]">
              "{deleteModal?.title}"
            </span>
            . This action cannot be undone.
          </p>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setDeleteModal(null)}
            >
              Keep Report
            </Button>
            <Button
              type="button"
              variant="danger"
              isLoading={deleting}
              loadingText="Deleting..."
              onClick={handleDelete}
            >
              Delete Grievance
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UserDashboard;
