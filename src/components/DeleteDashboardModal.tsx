import { useEffect, useState } from 'react';
import { X, Trash2, AlertCircle } from 'lucide-react';

interface Props {
  /** Name of the liveboard to delete; null keeps the modal closed. */
  name: string | null;
  onClose: () => void;
  /** Deletes the liveboard; should throw on failure so the modal can show it. */
  onConfirm: () => Promise<void>;
}

export default function DeleteDashboardModal({ name, onClose, onConfirm }: Props) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (name !== null) {
      setDeleting(false);
      setError('');
    }
  }, [name]);

  if (name === null) return null;

  async function confirm() {
    if (deleting) return;
    setDeleting(true);
    setError('');
    try {
      await onConfirm();
      // On success the parent closes this modal.
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete the liveboard.');
      setDeleting(false);
    }
  }

  return (
    <div className="winback-overlay" onClick={deleting ? undefined : onClose}>
      <div className="winback-modal" onClick={(e) => e.stopPropagation()}>
        <div className="winback-header">
          <div className="winback-title">
            <Trash2 size={18} />
            <span>Delete dashboard</span>
          </div>
          <button
            className="winback-close"
            onClick={onClose}
            disabled={deleting}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="winback-body">
          {error && (
            <div className="ma-inline-error">
              <AlertCircle size={15} /> {error}
            </div>
          )}
          <p>
            Delete <strong>{name}</strong>? This permanently removes the liveboard
            for everyone it is shared with and cannot be undone.
          </p>
        </div>

        <div className="winback-footer">
          <button className="winback-btn-secondary" onClick={onClose} disabled={deleting}>
            Cancel
          </button>
          <button className="winback-btn-primary ma-delete-confirm" onClick={confirm} disabled={deleting}>
            {deleting ? <span className="btn-spinner" /> : <Trash2 size={16} />}
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
