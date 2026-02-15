import React, { useEffect, useState } from 'react';
import { workflowsAPI, documentsAPI, visualizationsAPI } from '../services/api';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    workflows: 0,
    documents: 0,
    visualizations: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [workflowsRes, documentsRes, visualizationsRes] = await Promise.all([
          workflowsAPI.getAll(),
          documentsAPI.getAll(),
          visualizationsAPI.getAll(),
        ]);
        setStats({
          workflows: workflowsRes.data.count || workflowsRes.data.length || 0,
          documents: documentsRes.data.count || documentsRes.data.length || 0,
          visualizations: visualizationsRes.data.count || visualizationsRes.data.length || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to DataVision - Your workflow and data visualization platform</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-content">
            <h3>Workflows</h3>
            <p className="stat-number">{stats.workflows}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>Documents</h3>
            <p className="stat-number">{stats.documents}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Visualizations</h3>
            <p className="stat-number">{stats.visualizations}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Getting Started</h2>
        <p>Start by creating a workflow, uploading documents, or creating data visualizations.</p>
        <div className="quick-actions">
          <button className="btn btn-primary">Create Workflow</button>
          <button className="btn btn-secondary">Upload Document</button>
          <button className="btn btn-secondary">Create Visualization</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
