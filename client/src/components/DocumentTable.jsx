import React from 'react';
import './DocumentTable.css';

function DocumentTable({
  documents = [],
  currentUserId,
  userRole,
  onEdit,
  onSubmit,
  onApprove,
  onReject,
  onPublish,
  onArchive,
}) {
  const handleReject = (document) => {
    if (typeof window === 'undefined') {
      return;
    }

    const comment = window.prompt('Please enter a rejection comment:');

    if (!comment?.trim()) {
      window.alert('A rejection comment is required.');
      return;
    }

    onReject?.(document.id, comment.trim());
  };

  if (!documents.length) {
    return <p className="document-table-empty">No documents found.</p>;
  }

  return (
    <div className="document-table-wrapper">
      <table className="document-table">
        <colgroup>
          <col /><col /><col /><col /><col /><col />
        </colgroup>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Version</th>
            <th>Author</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((document) => {
            const title = document.title || document.name || 'Untitled document';
            const status = document.status || 'DRAFT';
            const version = typeof document.version === 'number' ? `v${document.version}` : '—';
            const author = document.author?.name || document.authorName || document.authorId || 'Unknown';
            const updatedAt = document.updatedAt
              ? new Date(document.updatedAt).toLocaleDateString()
              : '—';
            const authorId = document.author?.id || document.authorId;
            const actions = getActionsForStatus(status, userRole, currentUserId, authorId);

            return (
              <tr key={document.id || title}>
                <td title={title}>{title}</td>
                <td>
                  <span className={`status-badge ${getStatusBadgeClass(status)}`}>
                    {status.charAt(0) + status.slice(1).toLowerCase()}
                  </span>
                </td>
                <td>{version}</td>
                <td title={author}>{author}</td>
                <td>{updatedAt}</td>
                <td>
                  <div className="document-table-actions">
                    {actions.includes('Edit') && (
                      <button type="button" className="document-table-btn" onClick={() => onEdit?.(document.id)}>
                        Edit
                      </button>
                    )}
                    {actions.includes('Submit') && (
                      <button type="button" className="document-table-btn" onClick={() => onSubmit?.(document.id)}>
                        Submit
                      </button>
                    )}
                    {actions.includes('Approve') && (
                      <button type="button" className="document-table-btn" onClick={() => onApprove?.(document.id)}>
                        Approve
                      </button>
                    )}
                    {actions.includes('Reject') && (
                      <button type="button" className="document-table-btn document-table-btn-reject" onClick={() => handleReject(document)}>
                        Reject
                      </button>
                    )}
                    {actions.includes('Publish') && (
                      <button type="button" className="document-table-btn" onClick={() => onPublish?.(document.id)}>
                        Publish
                      </button>
                    )}
                    {actions.includes('Archive') && (
                      <button type="button" className="document-table-btn document-table-btn-archive" onClick={() => onArchive?.(document.id)}>
                        Archive
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function getActionsForStatus(status, userRole, currentUserId, authorId) {
  const normalizedStatus = (status || '').toUpperCase();
  // Ensure numeric comparison is safe regardless of how values arrive
  const isSameUser = Number(currentUserId) === Number(authorId);

  switch (normalizedStatus) {
    case 'DRAFT':
      return isSameUser && userRole === 'AUTHOR' ? ['Edit', 'Submit'] : [];

    case 'SUBMITTED':
    case 'IN_REVIEW':
      // Both REVIEWER and ADMIN can approve or reject submitted documents
      return (userRole === 'REVIEWER' || userRole === 'ADMIN') ? ['Approve', 'Reject'] : [];

    case 'REJECTED':
      return isSameUser && userRole === 'AUTHOR' ? ['Edit', 'Submit'] : [];

    case 'APPROVED':
      return userRole === 'ADMIN' ? ['Publish'] : [];

    case 'PUBLISHED':
      return userRole === 'ADMIN' ? ['Archive'] : [];

    case 'ARCHIVED':
      return [];

    default:
      return [];
  }
}

function getStatusBadgeClass(status) {
  const normalizedStatus = (status || '').toUpperCase();

  switch (normalizedStatus) {
    case 'DRAFT':
      return 'status-draft';
    case 'SUBMITTED':
    case 'IN_REVIEW':
      return 'status-review';
    case 'APPROVED':
      return 'status-approved';
    case 'PUBLISHED':
      return 'status-published';
    case 'REJECTED':
      return 'status-rejected';
    case 'ARCHIVED':
      return 'status-archived';
    default:
      return 'status-draft';
  }
}

export default DocumentTable;