import { useEffect, useState } from 'react';
import api from '../api/axios';
import DocumentTable from '../components/DocumentTable';
import DocumentModal from '../components/DocumentModal';
import Navbar from '../components/Navbar';
import { useAuth } from '../auth/AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);

  const fetchDocuments = async () => {
    setErrorMessage(null);
    setLoading(true);

    try {
      const response = await api.get('/documents');
      setDocuments(response.data || []);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
      setErrorMessage(error?.response?.data?.message || 'Unable to load documents.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleCreate = () => {
    setEditingDocument(null);
    setModalOpen(true);
  };

  const handleEdit = (id) => {
    const document = documents.find((item) => item.id === id);
    if (document) {
      setEditingDocument(document);
      setModalOpen(true);
    }
  };

  const handleSave = async (payload) => {
    try {
      if (editingDocument) {
        await api.put(`/documents/${editingDocument.id}`, payload);
        setSuccessMessage('Document updated successfully.');
      } else {
        await api.post('/documents', payload);
        setSuccessMessage('Document created successfully.');
      }

      setModalOpen(false);
      setEditingDocument(null);
      fetchDocuments();
    } catch (error) {
      console.error('Failed to save document:', error);
      setErrorMessage(error?.response?.data?.message || 'Unable to save document.');
    }
  };

  const handleAction = async (action, id, comment) => {
    try {
      const endpointMap = {
        submit:  `/documents/${id}/submit`,
        approve: `/documents/${id}/approve`,
        reject:  `/documents/${id}/reject`,
        publish: `/documents/${id}/publish`,
        archive: `/documents/${id}/archive`,
      };

      // For reject, send comment in the request body (second arg to api.post)
      const body = action === 'reject' && comment ? { comment } : {};
      await api.post(endpointMap[action], body);
      fetchDocuments();
    } catch (error) {
      console.error(`Failed to ${action} document:`, error);
      setErrorMessage(error?.response?.data?.message || `Unable to ${action} document.`);
    }
  };

  let content;

  if (loading) {
    content = <p style={{ color: '#64748b', padding: '24px 0', fontSize: '14px' }}>Loading documents…</p>;
  } else if (errorMessage) {
    content = null;
  } else {
    content = (
      <DocumentTable
        documents={documents}
        currentUserId={user?.id}
        userRole={user?.role}
        onEdit={handleEdit}
        onSubmit={(id) => handleAction('submit', id)}
        onApprove={(id) => handleAction('approve', id)}
        onReject={(id, comment) => handleAction('reject', id, comment)}
        onPublish={(id) => handleAction('publish', id)}
        onArchive={(id) => handleAction('archive', id)}
      />
    );
  }

  return (
    <div>
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <div>
            <h2>Documents</h2>
            {user?.role !== 'AUTHOR' && (
              <p className="page-description">
                Only authors can create documents. Other roles may review, approve, or archive documents according to their permissions.
              </p>
            )}
          </div>
          {user?.role === 'AUTHOR' && (
            <button type="button" onClick={handleCreate} className="button button-primary">
              + Create Document
            </button>
          )}
        </div>

        {successMessage && (
          <div className="status-message status-success">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="status-message status-error">
            {errorMessage}
          </div>
        )}

        {content}
      </div>

      <DocumentModal
        isOpen={modalOpen}
        mode={editingDocument ? 'edit' : 'create'}
        initialData={editingDocument}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

export default Dashboard;
