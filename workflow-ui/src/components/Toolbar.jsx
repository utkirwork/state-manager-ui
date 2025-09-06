import React from 'react';
import { FaPlus, FaTrash, FaPlay, FaStop, FaFileImport, FaTicketAlt } from 'react-icons/fa';
import { importTicketsWorkflow } from '../utils/csvImporter';

const Toolbar = ({ onAddState, onDeleteSelected, selectedElement, loadWorkflow, isCreatingTransition, onCancelTransition }) => {
  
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

  const loadTicketsWorkflow = async () => {
    try {
      console.log('Tickets Workflow yuklanmoqda...');
      const workflowData = await importTicketsWorkflow();
      console.log('Tickets Workflow yuklandi:', workflowData);
      
      if (loadWorkflow) {
        // Convert to the format expected by loadWorkflow
        const formattedData = {
          workflow: {
            name: workflowData.workflowName,
            prefix: workflowData.workflowPrefix,
            description: 'Real Tickets Workflow from CSV data'
          },
          states: workflowData.nodes.map(node => ({
            id: node.id,
            label: node.data.label,
            name: node.data.name,
            style: node.data.style
          })),
          transitions: workflowData.edges.map(edge => ({
            id: edge.id,
            label: edge.data.label,
            name: edge.data.name,
            from: edge.source,
            to: edge.target,
            roles: edge.data.roles,
            style: edge.data.style,
            controlPoints: edge.data.controlPoints || [{ x: 0, y: 0 }, { x: 0, y: 0 }],
            middleOffset: edge.data.middleOffset || { x: 0, y: 0 }
          }))
        };
        
        loadWorkflow(formattedData);
        alert(`Tickets Workflow muvaffaqiyatli yuklandi!\n${workflowData.nodes.length} ta state va ${workflowData.edges.length} ta transition`);
      }
    } catch (error) {
      console.error('Tickets Workflow yuklashda xatolik:', error);
      alert('Tickets Workflow yuklashda xatolik yuz berdi: ' + error.message);
    }
  };

  const load8StepWorkflow = async () => {
    try {
      const response = await fetch('/8-step-workflow.json');
      const workflowData = await response.json();
      if (loadWorkflow) {
        loadWorkflow(workflowData);
        alert(`8 Etapli Workflow muvaffaqiyatli yuklandi!\n${workflowData.states.length} ta state va ${workflowData.transitions.length} ta transition`);
      }
    } catch (error) {
      console.error('8 Etapli Workflow yuklashda xatolik:', error);
      alert('8 Etapli Workflow yuklashda xatolik yuz berdi');
    }
  };

  const load10StepWorkflow = async () => {
    try {
      const response = await fetch('/10-step-complex-workflow.json');
      const workflowData = await response.json();
      if (loadWorkflow) {
        loadWorkflow(workflowData);
        alert(`10 Etapli Murakkab Workflow muvaffaqiyatli yuklandi!\n${workflowData.states.length} ta state va ${workflowData.transitions.length} ta transition`);
      }
    } catch (error) {
      console.error('10 Etapli Workflow yuklashda xatolik:', error);
      alert('10 Etapli Workflow yuklashda xatolik yuz berdi');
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


      {/* Transition yaratish rejimini bekor qilish tugmasi */}
      {isCreatingTransition && (
        <button
          onClick={onCancelTransition}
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
            fontSize: '14px',
            animation: 'pulse 1s infinite'
          }}
        >
          <FaStop /> Transition Yaratishni Bekor Qilish
        </button>
      )}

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

      <button
        onClick={() => loadTicketsWorkflow()}
        style={{
          padding: '12px',
          backgroundColor: '#9c27b0',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        <FaTicketAlt /> Tickets Workflow
      </button>

      <button
        onClick={() => load8StepWorkflow()}
        style={{
          padding: '12px',
          backgroundColor: '#00bcd4',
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
        <FaPlay /> 8 Etapli Workflow
      </button>

      <button
        onClick={() => load10StepWorkflow()}
        style={{
          padding: '12px',
          backgroundColor: '#ff5722',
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
        <FaStop /> 10 Etapli Murakkab
      </button>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '6px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>Yo'riqnoma:</h4>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#333' }}>
          <li>State qo'shish uchun yuqoridagi tugmani bosing</li>
          <li>Transition yaratish uchun bir stateni ikkinchisiga tortib ulab qo'ying</li>
          <li>Element ustiga bosib xossalarini o'zgartiring</li>
          <li>O'ng paneldan rol va nomlarni o'rnating</li>
          <li><strong>Tickets Workflow</strong> - CSV faylidan yuklash</li>
          <li><strong>8 Etapli</strong> - murakkab workflow</li>
          <li><strong>10 Etapli</strong> - qaytariluvchi workflow</li>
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