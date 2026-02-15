import React, { useEffect, useState } from 'react';
import { visualizationsAPI } from '../services/api';
import './Visualizations.css';

interface Visualization {
  id: number;
  name: string;
  description: string;
  chart_type: string;
  created_at: string;
}

const Visualizations: React.FC = () => {
  const [visualizations, setVisualizations] = useState<Visualization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVisualizations();
  }, []);

  const fetchVisualizations = async () => {
    try {
      const response = await visualizationsAPI.getAll();
      setVisualizations(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching visualizations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading visualizations...</div>;
  }

  return (
    <div className="visualizations">
      <div className="page-header">
        <h1>Visualizations</h1>
        <p>Create and manage your data visualizations</p>
      </div>

      <div className="visualizations-grid">
        {visualizations.map((viz) => (
          <div key={viz.id} className="visualization-card">
            <div className="visualization-preview">
              <div className="chart-placeholder">
                {viz.chart_type === 'bar' && '📊'}
                {viz.chart_type === 'line' && '📈'}
                {viz.chart_type === 'pie' && '🥧'}
                {!['bar', 'line', 'pie'].includes(viz.chart_type) && '📉'}
              </div>
            </div>
            <div className="visualization-info">
              <h3>{viz.name}</h3>
              <p className="visualization-description">{viz.description || 'No description'}</p>
              <div className="visualization-meta">
                <span className="chart-type">{viz.chart_type}</span>
                <span className="visualization-date">
                  {new Date(viz.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="visualization-actions">
              <button className="btn btn-primary">View</button>
              <button className="btn btn-secondary">Edit</button>
            </div>
          </div>
        ))}
      </div>

      {visualizations.length === 0 && (
        <div className="empty-state">
          <p>No visualizations yet. Create your first visualization to get started!</p>
        </div>
      )}
    </div>
  );
};

export default Visualizations;
