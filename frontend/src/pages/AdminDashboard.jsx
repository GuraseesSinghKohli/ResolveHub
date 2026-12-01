import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Layers,
  Search,
  Filter,
  RefreshCw,
  Edit3,
  TrendingUp,
  Building,
  User,
  Trash2,
} from 'lucide-react';
import API from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { ComplaintCard, StatusBadge } from '../components/ComplaintCard.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';

const AdminDashboard = () => {
  const { userInfo } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Status update modal state
  const [statusModal, setStatusModal] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [resolutionNote, setResolutionNote] = useState('');
  const [updating, setUpdating] = useState(false);

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Ensure Admin theme (Cool Slate) is active on this page
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'admin');
    document.body.setAttribute('data-theme', 'admin');
    return () => {
      document.documentElement.setAttribute('data-theme', 'student');
      document.body.setAttribute('data-theme', 'student');
    };
  }, []);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/complaints');
      setComplaints(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const openStatusModal = (complaintId, currentStatus) => {
    setStatusModal(complaintId);
    setNewStatus(currentStatus);
    setResolutionNote('');
  };

  const handleStatusChange = async (e) => {
    e.preventDefault();
    if (!statusModal || !newStatus) return;
    setUpdating(true);
    try {
      await API.put(`/complaints/${statusModal}/status`, {
        status: newStatus,
        resolutionNote: resolutionNote.trim() || undefined,
      });
      toast.success('Grievance status updated and recorded in audit log.');
      setStatusModal(null);
      setNewStatus('');
      setResolutionNote('');
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating(false);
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
      toast.success('Complaint record removed permanently.');
      setDeleteModal(null);
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete complaint');
    } finally {
      setDeleting(false);
    }
  };

  // Extract unique categories
  const categories = [
    'All',
    ...Array.from(new Set(complaints.map((c) => c.category))).filter(Boolean),
  ];

  const filteredComplaints = complaints.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesCategory =
      categoryFilter === 'All' || c.category === categoryFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.submittedBy?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.submittedBy?.email?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === 'Pending').length,
    progress: complaints.filter((c) => c.status === 'In Progress').length,
    resolved: complaints.filter((c) => c.status === 'Resolved').length,
  };

  const resolutionRate =
    stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

  return (
    <div className="py-4 sm:py-6 space-y-6" data-theme="admin">
      {/* 2-Column Vertical Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Vertical Control Center / Sidebar (Sticky) */}
        <aside className="lg:col-span-4 xl:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Managing Officer Card */}
          <div className="p-5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold text-[var(--text-primary)] truncate">
                    GNDEC Admin Console
                  </h1>
                  <Badge variant="warning" size="sm" dot>
                    Officer
                  </Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  Central Redressal · <span className="font-semibold text-[var(--text-primary)]">{userInfo?.name}</span>
                </p>
                <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                  {userInfo?.email}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                aria-label="Refresh data"
                className="p-2"
                onClick={fetchComplaints}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              </Button>
            </div>

            <Button
              variant="secondary"
              size="md"
              className="w-full justify-center shadow-xs text-xs"
              leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />}
              onClick={fetchComplaints}
            >
              Sync Live Redressals
            </Button>
          </div>

          {/* Combined Campus Redressal Overview & Status Filter */}
          <div className="p-5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
              <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider font-heading">
                Campus Redressal Status
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {stats.resolved}/{stats.total} Closed
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  id: 'All',
                  title: 'Total Filed',
                  subtitle: 'Across all campus units',
                  count: stats.total,
                  icon: <Layers className="w-4 h-4 text-[var(--text-secondary)]" />,
                  containerClass: 'bg-[var(--surface-secondary)]/60 border-[var(--border-color)]',
                  activeRing: 'ring-2 ring-[var(--action-primary)] border-[var(--action-primary)]',
                  iconBoxClass: 'bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-color)]',
                  titleClass: 'text-[var(--text-primary)]',
                  subtitleClass: 'text-[var(--text-muted)]',
                  countClass: 'text-[var(--text-primary)]',
                },
                {
                  id: 'Pending',
                  title: 'Under Review',
                  subtitle: 'Awaiting department triage',
                  count: stats.pending,
                  icon: <Clock className="w-4 h-4" />,
                  containerClass: 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-800/40',
                  activeRing: 'ring-2 ring-amber-500 border-amber-500',
                  iconBoxClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
                  titleClass: 'text-amber-900 dark:text-amber-300',
                  subtitleClass: 'text-amber-700/80 dark:text-amber-400/70',
                  countClass: 'text-amber-900 dark:text-amber-300',
                },
                {
                  id: 'In Progress',
                  title: 'In Progress',
                  subtitle: 'Crew / vendor dispatched',
                  count: stats.progress,
                  icon: <AlertCircle className="w-4 h-4" />,
                  containerClass: 'bg-[#C4B5FD]/10 dark:bg-[#C4B5FD]/5 border-[#C4B5FD]/30',
                  activeRing: 'ring-2 ring-[#8B5CF6] border-[#8B5CF6]',
                  iconBoxClass: 'bg-[#C4B5FD]/20 text-[#6D28D9] dark:text-[#C4B5FD]',
                  titleClass: 'text-[var(--text-primary)]',
                  subtitleClass: 'text-[var(--text-muted)]',
                  countClass: 'text-[var(--text-primary)]',
                },
                {
                  id: 'Resolved',
                  title: 'Resolved',
                  subtitle: 'Verified & archived',
                  count: stats.resolved,
                  icon: <CheckCircle2 className="w-4 h-4" />,
                  containerClass: 'bg-[#7CE3C3]/10 dark:bg-[#7CE3C3]/5 border-[#7CE3C3]/30',
                  activeRing: 'ring-2 ring-[#10B981] border-[#10B981]',
                  iconBoxClass: 'bg-[#7CE3C3]/20 text-[#0A5C43] dark:text-[#7CE3C3]',
                  titleClass: 'text-[#0A5C43] dark:text-[#7CE3C3]',
                  subtitleClass: 'text-[var(--text-muted)]',
                  countClass: 'text-[#0A5C43] dark:text-[#7CE3C3]',
                },
              ].map((item) => {
                const isActive = statusFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStatusFilter(item.id)}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition cursor-pointer ${
                      item.containerClass
                    } ${isActive ? `${item.activeRing} shadow-xs` : 'hover:opacity-90'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-2xs ${item.iconBoxClass}`}>
                        {item.icon}
                      </div>
                      <div>
                        <div className={`text-xs font-semibold flex items-center gap-1.5 ${item.titleClass}`}>
                          <span>{item.title}</span>
                          {isActive && (
                            <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-black/10 dark:bg-white/15">
                              Active
                            </span>
                          )}
                        </div>
                        <div className={`text-[10px] ${item.subtitleClass}`}>{item.subtitle}</div>
                      </div>
                    </div>
                    <span className={`text-lg font-extrabold font-heading tabular-nums ${item.countClass}`}>
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Resolution Progress Bar */}
            {stats.total > 0 && (
              <div className="pt-2">
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-[var(--text-secondary)] font-medium">Resolution Efficiency</span>
                  <span className="font-mono font-bold text-[var(--text-primary)]">
                    {resolutionRate}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--surface-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#7CE3C3] transition-all duration-500"
                    style={{ width: `${resolutionRate}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Campus Category Filter */}
          <div className="p-4 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs space-y-2">
            <label
              htmlFor="admin-category-filter"
              className="block text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider font-heading px-1"
            >
              Campus Scope
            </label>
            <select
              id="admin-category-filter"
              name="categoryFilter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-2 focus:ring-[var(--action-primary)]/20 transition cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Campus Categories' : c}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Right Column: Main Grievance Management Feed */}
        <main className="lg:col-span-8 xl:col-span-8 space-y-4">
          {/* Search & Active Filters Bar */}
          <div className="p-3 sm:p-4 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" />
              <input
                id="admin-search-grievances"
                name="search"
                type="text"
                placeholder="Search by student name, roll number, issue title, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-2 focus:ring-[var(--action-primary)]/20 transition"
                aria-label="Search student or issue"
              />
            </div>

            {/* Active Filter Indicators */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-secondary)]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span>Showing:</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {statusFilter === 'All' ? 'All Statuses' : statusFilter === 'Pending' ? 'Under Review' : statusFilter}
                </span>
                {categoryFilter !== 'All' && (
                  <>
                    <span>in</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {categoryFilter}
                    </span>
                  </>
                )}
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

              {(statusFilter !== 'All' || categoryFilter !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setStatusFilter('All');
                    setCategoryFilter('All');
                    setSearchQuery('');
                  }}
                  className="text-xs text-[var(--action-primary)] hover:underline font-medium cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Grievance Management List */}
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
                icon={<ShieldCheck className="w-6 h-6 text-[var(--text-muted)]" />}
                title="No Grievances Found"
                description="No student complaints currently match your active filters or search criteria."
              />
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredComplaints.map((item) => (
                  <ComplaintCard
                    key={item._id}
                    complaint={item}
                    isAdmin={true}
                    onStatusChange={openStatusModal}
                    onDelete={openDeleteModal}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Update Status Modal */}
      <Modal
        isOpen={!!statusModal}
        onClose={() => setStatusModal(null)}
        title="Update Grievance Status"
        description="Set the new lifecycle stage and optionally append administrative resolution notes."
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleStatusChange} className="space-y-4">
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text-primary)]">
              Status Progression
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: 'Pending', label: 'Under Review', variant: 'warning' },
                { val: 'In Progress', label: 'In Progress', variant: 'primary' },
                { val: 'Resolved', label: 'Resolved', variant: 'success' },
              ].map((s) => (
                <button
                  type="button"
                  key={s.val}
                  onClick={() => setNewStatus(s.val)}
                  className={`p-2.5 rounded-xl border text-center transition cursor-pointer text-xs font-semibold ${
                    newStatus === s.val
                      ? 'bg-[var(--action-primary)] text-[var(--action-primary-text)] border-[var(--action-primary)] shadow-xs'
                      : 'border-[var(--border-color)] hover:bg-[var(--surface-secondary)] text-[var(--text-primary)]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-resolution-note"
              className="text-xs font-semibold text-[var(--text-primary)]"
            >
              Resolution Note / Administrative Comment
            </label>
            <textarea
              id="admin-resolution-note"
              name="resolutionNote"
              rows={4}
              placeholder="e.g. Estate office technician dispatched. Replacement parts installed on 22 Jul 2026."
              value={resolutionNote}
              onChange={(e) => setResolutionNote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--action-primary)] focus:ring-1 focus:ring-[var(--action-primary)] transition resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setStatusModal(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={updating}
              loadingText="Saving..."
            >
              Save Status Update
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Remove Grievance Record"
        description="Permanently purge this complaint from the institutional audit record."
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Grievance:{' '}
            <span className="font-semibold text-[var(--text-primary)]">
              "{deleteModal?.title}"
            </span>
            . This administrative deletion will be immediate.
          </p>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setDeleteModal(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              isLoading={deleting}
              loadingText="Deleting..."
              onClick={handleDelete}
            >
              Purge Grievance
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
