import React, { useState, memo } from 'react';
import { Handle, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { FaPlus, FaLink, FaTrash } from 'react-icons/fa';

const CustomNode = ({ data, id, xPos, yPos, selected }) => {
  const isPortal = data?.isPortal || false;
  const [menuVisible, setMenuVisible] = useState(false);

  const onAddChild = (e) => {
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent('addChildState', { detail: { nodeId: id } }));
  };

  const onStartConnection = (e) => {
      e.stopPropagation();
      // Dispatch event to open a node selector modal in App.jsx
      window.dispatchEvent(new CustomEvent('openNodeSelector', { detail: { nodeId: id, position: { x: xPos, y: yPos } } }));
  };

  const nodeStyle = {
      background: data.backgroundColor || (data.isPortal ? '#f0f0f0' : '#fff'),
      border: `2px solid ${
          selected ? '#6366f1' : 
          data.isPortal ? '#a0a0a0' : 
          data.borderColor || '#cbd5e1'
      }`,
      borderRadius: '8px',
      padding: '15px 20px',
      fontSize: '14px',
      fontWeight: '600',
      color: data.isPortal ? '#555' : '#1e293b',
      boxShadow: selected ? '0 4px 12px rgba(99, 102, 241, 0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'all 0.2s ease-in-out',
      position: 'relative',
      cursor: 'pointer',
  };

  const handleStyle = {
      width: '10px',
      height: '10px',
      background: '#4b5563',
      border: '2px solid white',
  };

  const menuStyle = {
      position: 'absolute',
      top: '50%',
      right: '-35px',
      transform: 'translateY(-50%)',
      display: menuVisible ? 'flex' : 'none',
      flexDirection: 'column',
      gap: '5px',
      background: 'white',
      padding: '5px',
      borderRadius: '6px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
      zIndex: 10,
  };

  const menuButtonStyle = {
      background: '#f1f5f9',
      border: 'none',
      borderRadius: '4px',
      padding: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#475569',
      transition: 'background-color 0.2s',
  };


  return (
      <div 
          style={nodeStyle}
          onMouseEnter={() => setMenuVisible(true)}
          onMouseLeave={() => setMenuVisible(false)}
      >
          <Handle type="target" position={Position.Left} style={{ ...handleStyle, left: '-6px' }} />
          <div>{data.label}</div>
          
          {selected && !data.isPortal && (
              <div style={menuStyle}>
                  <button onClick={onAddChild} style={menuButtonStyle} title="Yangi State Yaratish">
                      <FaPlus />
                  </button>
                  <button onClick={onStartConnection} style={menuButtonStyle} title="Mavjudga Ulash">
                      <FaLink />
                  </button>
              </div>
          )}

          <Handle type="source" position={Position.Right} style={{ ...handleStyle, right: '-6px' }} />
      </div>
  );
};

export default memo(CustomNode); 