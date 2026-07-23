import { useEffect, useState } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import AuditTable from '../components/AuditTable';

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const fetchAuditLogs = async () => {
      setErrorMessage(null);
      try {
        const response = await api.get('/documents/audit');
        setLogs(response.data || []);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
        setErrorMessage(error?.response?.data?.message || 'Unable to load audit logs.');
      } finally {
        setLoading(false);
      }
    };

    fetchAuditLogs();
  }, []);

  let content;

  if (loading) {
    content = <p style={{ color: '#64748b', padding: '24px 0', fontSize: '14px' }}>Loading audit logs…</p>;
  } else if (errorMessage) {
    content = <div className="status-message status-error">{errorMessage}</div>;
  } else {
    content = <AuditTable logs={logs} />;
  }

  return (
    <div>
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h2>Audit Logs</h2>
        </div>
        {content}
      </div>
    </div>
  );
}

export default AuditLogs;
