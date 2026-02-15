import React, { useEffect, useState } from 'react';
import { workflowsAPI } from '../services/api';
import './Workflows.css';

interface Workflow {
  id: number;
  name: string;
  description: string;
  status: string;
  created_at: string;
  steps_count: number;
  completed_steps_count: number;
}

const Workflows: React.FC = () => {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'draft',
  });

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const fetchWorkflows = async () => {
    try {
      const response = await workflowsAPI.getAll();
      setWorkflows(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching workflows:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const response = await workflowsAPI.create(formData);
      console.log('Workflow created:', response.data);
      setShowModal(false);
      setFormData({ name: '', description: '', status: 'draft' });
      await fetchWorkflows();
    } catch (error: any) {
      console.error('Error creating workflow:', error);
      const errorMessage = error.response?.data?.detail || 
                          error.response?.data?.error || 
                          error.response?.data?.message ||
                          'Failed to create workflow. Please try again.';
      setError(errorMessage);
      console.error('Full error response:', error.response?.data);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading workflows...</div>;
  }

  return (
    <div className="workflows">
      <div className="page-header">
        <h1>Workflows</h1>
        <p>Manage your workflows and processes</p>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Create Workflow
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Workflow</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              {error && <div className="error-message" style={{ marginBottom: '16px' }}>{error}</div>}
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)} disabled={submitting}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="workflows-grid">
        {workflows.map((workflow) => (
          <div key={workflow.id} className="workflow-card">
            <h3>{workflow.name}</h3>
            <p className="workflow-description">{workflow.description || 'No description'}</p>
            <div className="workflow-meta">
              <span className={`status-badge status-${workflow.status}`}>
                {workflow.status}
              </span>
              <span className="steps-info">
                {workflow.completed_steps_count || 0} / {workflow.steps_count || 0} steps
              </span>
            </div>
            <div className="workflow-actions">
              <button className="btn btn-secondary">View</button>
              <button className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {workflows.length === 0 && (
        <div className="empty-state">
          <p>No workflows yet. Create your first workflow to get started!</p>
        </div>
      )}
    </div>
  );
};

export default Workflows;
