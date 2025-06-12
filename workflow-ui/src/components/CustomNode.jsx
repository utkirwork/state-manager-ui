import React from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = ({ data, selected }) => {
  return (
    <div
      style={{
        padding: '10px 15px',
        borderRadius: '8px',
        border: '2px solid #4caf50',
        backgroundColor: data.backgroundColor || '#6ede87',
        fontWeight: 'bold',
        fontSize: '14px',
        minWidth: '120px',
        textAlign: 'center',
        position: 'relative',
        boxShadow: selected ? '0 0 0 3px rgba(33, 150, 243, 0.3)' : '0 2px 4px rgba(0,0,0,0.1)',
        color: '#333'
      }}
    >
      {/* Chap tomondagi handle */}
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: '#555',
          width: '12px',
          height: '12px',
          border: '2px solid white',
          left: '-6px'
        }}
      />
      
      {data.label}
      
      {/* O'ng tomondagi handle */}
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: '#555',
          width: '12px',
          height: '12px',
          border: '2px solid white',
          right: '-6px'
        }}
      />
    </div>
  );
};

export default CustomNode; 