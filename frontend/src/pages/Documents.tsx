import React, { useEffect, useState } from 'react';
import { documentsAPI } from '../services/api';
import './Documents.css';

interface Document {
  id: number;
  title: string;
  description: string;
  file_type: string;
  created_at: string;
  file_url: string;
}

const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await documentsAPI.getAll();
      setDocuments(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading documents...</div>;
  }

  return (
    <div className="documents">
      <div className="page-header">
        <h1>Documents</h1>
        <p>Manage your documents and files</p>
      </div>

      <div className="documents-list">
        {documents.map((doc) => (
          <div key={doc.id} className="document-card">
            <div className="document-icon">
              {doc.file_type === 'pdf' && '📄'}
              {doc.file_type === 'docx' && '📝'}
              {doc.file_type === 'xlsx' && '📊'}
              {!['pdf', 'docx', 'xlsx'].includes(doc.file_type) && '📎'}
            </div>
            <div className="document-info">
              <h3>{doc.title}</h3>
              <p className="document-description">{doc.description || 'No description'}</p>
              <div className="document-meta">
                <span className="file-type">{doc.file_type.toUpperCase()}</span>
                <span className="document-date">
                  {new Date(doc.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="document-actions">
              <a
                href={doc.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View
              </a>
            </div>
          </div>
        ))}
      </div>

      {documents.length === 0 && (
        <div className="empty-state">
          <p>No documents yet. Upload your first document to get started!</p>
        </div>
      )}
    </div>
  );
};

export default Documents;
