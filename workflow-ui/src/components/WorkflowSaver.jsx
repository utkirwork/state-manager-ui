import React, { useState } from 'react';
import { FaSave, FaDownload, FaUpload, FaCheck, FaSpinner } from 'react-icons/fa';

const WorkflowSaver = ({ exportWorkflow, loadWorkflow, workflowName, workflowData, onUpdateWorkflow }) => {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    try {
      setSaving(true);
      setError('');
      setSaved(false);

      const workflowDataToSave = exportWorkflow();
      
      // Validatsiya
      if (workflowDataToSave.states.length < 2) {
        throw new Error('Kamida 2 ta state bo\'lishi kerak');
      }
      if (workflowDataToSave.transitions.length < 1) {
        throw new Error('Kamida 1 ta transition bo\'lishi kerak');
      }

      // Hozircha local storage ga saqlash
      localStorage.setItem('workflow_' + workflowName, JSON.stringify(workflowDataToSave));
      
      console.log('Workflow saqlandi:', workflowDataToSave);
      setSaved(true);
      
      // 3 soniyadan keyin success holatini tozalash
      setTimeout(() => setSaved(false), 3000);

    } catch (err) {
      console.error('Xatolik:', err);
      setError(err.message || 'Saqlashda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadJSON = () => {
    const workflowDataToDownload = exportWorkflow();
    const dataStr = JSON.stringify(workflowDataToDownload, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${workflowName.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLoadJSON = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (loadWorkflow) {
            loadWorkflow(data);
            alert('JSON muvaffaqiyatli yuklandi!');
          }
        } catch (err) {
          alert('JSON faylini o\'qishda xatolik: ' + err.message);
        }
      };
      reader.readAsText(file);
    } else {
      alert('Iltimos, JSON fayl tanlang');
    }
    // Input ni tozalash
    event.target.value = '';
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      border: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      minWidth: '200px'
    }}>
      <h4 style={{ margin: 0, color: '#333' }}>Saqlash va Yuklash</h4>

      <div>
        <label style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
          Workflow Prefix:
        </label>
        <input
          type="text"
          value={workflowData?.prefix || ''}
          onChange={(e) => onUpdateWorkflow && onUpdateWorkflow({ prefix: e.target.value })}
          placeholder="task_"
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        />
      </div>

      {error && (
        <div style={{
          padding: '8px',
          backgroundColor: '#ffebee',
          color: '#c62828',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          {error}
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          padding: '12px',
          backgroundColor: saved ? '#4caf50' : (saving ? '#ff9800' : '#2196f3'),
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: saving ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px'
        }}
      >
        {saving ? <FaSpinner style={{animation: 'spin 1s linear infinite'}} /> : (saved ? <FaCheck /> : <FaSave />)}
        {saving ? 'Saqlanmoqda...' : (saved ? 'Saqlandi!' : 'Bazaga Saqlash')}
      </button>

      <div style={{ display: 'flex', gap: '5px' }}>
        <button
          onClick={handleDownloadJSON}
          style={{
            padding: '8px 12px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            flex: 1
          }}
        >
          <FaDownload /> JSON
        </button>

        <label style={{
          padding: '8px 12px',
          backgroundColor: '#ff9800',
          color: 'white',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '12px',
          flex: 1
        }}>
          <FaUpload /> Yuklash
          <input
            type="file"
            accept=".json"
            onChange={handleLoadJSON}
            style={{ display: 'none' }}
          />
        </label>
      </div>
    </div>
  );
};

export default WorkflowSaver; 