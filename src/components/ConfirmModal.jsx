export default function ConfirmModal({ user, onConfirm, onCancel, loading }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal confirm-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-body" style={{ padding: '2rem' }}>
          <div className="confirm-icon">🗑️</div>
          <div className="confirm-title">Delete User?</div>
          <div className="confirm-text">
            Are you sure you want to delete <strong>{user?.firstName} {user?.lastName}</strong>?
            This action cannot be undone.
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting…' : 'Delete User'}
          </button>
        </div>
      </div>
    </div>
  );
}
