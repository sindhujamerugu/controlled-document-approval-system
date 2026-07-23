import React from 'react';
import './AuditTable.css';

function getActionClass(action) {
  const map = {
    CREATE: 'action-create',
    UPDATE: 'action-update',
    SUBMIT: 'action-submit',
    APPROVE: 'action-approve',
    REJECT: 'action-reject',
    PUBLISH: 'action-publish',
    ARCHIVE: 'action-archive',
  };
  return map[(action || '').toUpperCase()] || '';
}

function AuditTable({ logs = [] }) {
  if (!logs.length) {
    return <p className="audit-table-empty">No audit logs found.</p>;
  }

  return (
    <div className="audit-table-wrapper">
      <table className="audit-table">
        <colgroup>
          <col /><col /><col /><col /><col />
        </colgroup>
        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Document</th>
            <th>Timestamp</th>
            <th>Comment</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id || `${log.action}-${log.createdAt}`}>
              <td title={log.user?.name || 'Unknown'}>{log.user?.name || 'Unknown'}</td>
              <td>
                <span className={`audit-action-badge ${getActionClass(log.action)}`}>
                  {log.action || 'Unknown'}
                </span>
              </td>
              <td title={log.document?.title || '—'}>{log.document?.title || '—'}</td>
              <td>{formatTimestamp(log.createdAt)}</td>
              <td>{log.comment || <span style={{ color: '#94a3b8' }}>—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatTimestamp(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString();
}

export default AuditTable;
