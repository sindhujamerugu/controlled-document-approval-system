import { useEffect, useState } from 'react';
import './DocumentModal.css';

function DocumentModal({ isOpen, mode = 'create', initialData = null, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setTitle(initialData?.title || '');
    setContent(initialData?.content || '');
  }, [isOpen, initialData]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanedTitle = title.trim();
    const cleanedContent = content.trim();

    if (!cleanedTitle || !cleanedContent) {
      window.alert('Title and content are required.');
      return;
    }

    onSave?.({ title: cleanedTitle, content: cleanedContent });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          onClose?.();
        }
      }}
      role="presentation"
    >
      <div
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'edit' ? 'Edit document' : 'Create document'}
      >
        <h3>{mode === 'edit' ? 'Edit Document' : 'Create Document'}</h3>

        <form onSubmit={handleSubmit} className="modal-form">
          <label className="modal-field">
            <span>Title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter document title"
            />
          </label>

          <label className="modal-field">
            <span>Content</span>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows="6"
              placeholder="Enter document content"
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="modal-btn secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="modal-btn primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DocumentModal;
