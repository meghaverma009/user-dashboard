import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import { useToast } from '../context/ToastContext';
import { createUser, updateUser, deleteUser } from '../utils/api';
import Avatar from '../components/Avatar';
import Badge from '../components/Badge';
import SkeletonRows from '../components/SkeletonRows';
import Pagination from '../components/Pagination';
import UserFormModal from '../components/UserFormModal';
import ConfirmModal from '../components/ConfirmModal';

export default function UsersPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const {
    users, allCount, totalCount, loading, error,
    search, setSearch,
    roleFilter, setRoleFilter,
    genderFilter, setGenderFilter,
    sortField, sortDir, toggleSort,
    page, setPage, totalPages,
    addUserLocally, updateUserLocally, deleteUserLocally,
  } = useUsers();

  const [formModal, setFormModal] = useState(null); // null | { mode: 'create' | 'edit', user? }
  const [confirmUser, setConfirmUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon">⇅</span>;
    return <span className="sort-icon">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (formModal.mode === 'create') {
        const created = await createUser(data);
        // DummyJSON returns fake id, add with client-side id to avoid collision
        addUserLocally({ ...data, id: created.id || Date.now() });
        addToast({ type: 'success', title: 'User created', desc: `${data.firstName} ${data.lastName} added.` });
      } else {
        const updated = await updateUser(formModal.user.id, data);
        updateUserLocally({ ...formModal.user, ...data, id: formModal.user.id });
        addToast({ type: 'success', title: 'User updated', desc: `Changes saved for ${data.firstName}.` });
      }
      setFormModal(null);
    } catch (e) {
      addToast({ type: 'error', title: 'Error', desc: e.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteUser(confirmUser.id);
      deleteUserLocally(confirmUser.id);
      addToast({ type: 'success', title: 'Deleted', desc: `${confirmUser.firstName} removed.` });
      setConfirmUser(null);
    } catch (e) {
      addToast({ type: 'error', title: 'Error', desc: e.message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">
            {loading ? 'Loading…' : `${allCount} of ${totalCount} users`}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormModal({ mode: 'create' })}>
          + Add User
        </button>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-chip">
          <div className="stat-icon">👥</div>
          <div>
            <div className="stat-value">{totalCount}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </div>
        <div className="stat-chip">
          <div className="stat-icon" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>✓</div>
          <div>
            <div className="stat-value">{allCount}</div>
            <div className="stat-label">Filtered Results</div>
          </div>
        </div>
        <div className="stat-chip">
          <div className="stat-icon" style={{ background: 'var(--warning-light)', color: 'var(--warning)' }}>📄</div>
          <div>
            <div className="stat-value">{totalPages || 1}</div>
            <div className="stat-label">Pages</div>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="error-banner">
          ⚠ {error} — <button className="btn-ghost btn-sm" onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search by name or email…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
            <option value="user">User</option>
          </select>
          <select className="filter-select" value={genderFilter} onChange={e => setGenderFilter(e.target.value)}>
            <option value="">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="toolbar-right">
          {(search || roleFilter || genderFilter) && (
            <button className="btn btn-secondary btn-sm" onClick={() => { setSearch(''); setRoleFilter(''); setGenderFilter(''); }}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th
                className={`sortable ${sortField === 'name' ? 'sort-active' : ''}`}
                onClick={() => toggleSort('name')}
              >
                Name <SortIcon field="name" />
              </th>
              <th>Phone</th>
              <th>Company</th>
              <th>Role</th>
              <th
                className={`sortable ${sortField === 'age' ? 'sort-active' : ''}`}
                onClick={() => toggleSort('age')}
              >
                Age <SortIcon field="age" />
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows count={10} />
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <div className="empty-title">No users found</div>
                    <div className="empty-text">Try adjusting your filters or search terms</div>
                  </div>
                </td>
              </tr>
            ) : users.map(user => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <Avatar src={user.image} name={`${user.firstName} ${user.lastName}`} />
                    <div>
                      <div className="user-name">{user.firstName} {user.lastName}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 500 }}>{user.firstName} {user.lastName}</td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user.phone}</td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user.company?.name || '—'}</td>
                <td><Badge label={user.role} /></td>
                <td style={{ color: 'var(--text-secondary)' }}>{user.age}</td>
                <td>
                  <div className="action-group">
                    <button
                      className="action-btn action-btn-view"
                      title="View details"
                      onClick={() => navigate(`/users/${user.id}`)}
                    >👁</button>
                    <button
                      className="action-btn action-btn-edit"
                      title="Edit user"
                      onClick={() => setFormModal({ mode: 'edit', user })}
                    >✏️</button>
                    <button
                      className="action-btn action-btn-delete"
                      title="Delete user"
                      onClick={() => setConfirmUser(user)}
                    >🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination
          page={page}
          totalPages={totalPages}
          total={allCount}
          pageSize={10}
          onPage={setPage}
        />
      </div>

      {/* Modals */}
      {formModal && (
        <UserFormModal
          user={formModal.user}
          onSave={handleSave}
          onClose={() => setFormModal(null)}
          loading={saving}
        />
      )}

      {confirmUser && (
        <ConfirmModal
          user={confirmUser}
          onConfirm={handleDelete}
          onCancel={() => setConfirmUser(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
