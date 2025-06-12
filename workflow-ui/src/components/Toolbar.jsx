import React from 'react';
import { FaPlus, FaTrash, FaPlay, FaStop, FaFileImport } from 'react-icons/fa';

const Toolbar = ({ onAddState, onDeleteSelected, selectedElement, loadWorkflow }) => {
  
  const loadSampleWorkflow = async () => {
    try {
      const response = await fetch('/sample-workflow.json');
      const sampleData = await response.json();
      if (loadWorkflow) {
        loadWorkflow(sampleData);
      }
    } catch (error) {
      console.error('Namuna yuklashda xatolik:', error);
      alert('Namuna yuklashda xatolik yuz berdi');
    }
  };

  return (
    <div style={{
      width: '200px',
      backgroundColor: '#f5f5f5',
      padding: '20px',
      borderRight: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      <h3 style={{ margin: 0, marginBottom: '20px', color: '#333' }}>Asboblar</h3>
      
      <button
        onClick={onAddState}
        style={{
          padding: '12px',
          backgroundColor: '#4caf50',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px'
        }}
      >
        <FaPlus /> State Qo'shish
      </button>

      <button
        onClick={onDeleteSelected}
        disabled={!selectedElement}
        style={{
          padding: '12px',
          backgroundColor: selectedElement ? '#f44336' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: selectedElement ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px'
        }}
      >
        <FaTrash /> Tanlanganni O'chirish
      </button>

      <button
        onClick={() => loadSampleWorkflow()}
        style={{
          padding: '12px',
          backgroundColor: '#ff9800',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px'
        }}
      >
        <FaFileImport /> Namuna Yuklash
      </button>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '6px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>Yo'riqnoma:</h4>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#333' }}>
          <li>State qo'shish uchun yuqoridagi tugmani bosing</li>
          <li>Transition yaratish uchun bir stateni ikkinchisiga tortib ulab qo'ying</li>
          <li>Element ustiga bosib xossalarini o'zgartiring</li>
          <li>O'ng paneldan rol va nomlarni o'rnating</li>
        </ul>
      </div>

      <div style={{ marginTop: 'auto', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '6px' }}>
        <p style={{ margin: 0, fontSize: '12px', color: '#f57c00' }}>
          <strong>Eslatma:</strong> Workflow saqlanishi uchun kamida 2 ta state va 1 ta transition bo'lishi kerak.
        </p>
      </div>
    </div>
  );
};

export default Toolbar; 