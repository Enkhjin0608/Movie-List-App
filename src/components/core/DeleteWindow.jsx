import './DeleteWindow.css';

export default function DeleteWindow({ open, onCancel, onDelete, message }) {
  if (!open) return null;
  return (
    <div className="delete-window-overlay">
      <div className="delete-window">
        <div className="delete-window-message">{message || 'Are you sure you want to delete this item?'}</div>
        <div className="delete-window-actions">
          <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}
