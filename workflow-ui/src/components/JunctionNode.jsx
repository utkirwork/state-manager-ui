import React from 'react';
import { Handle, Position } from 'reactflow';

const junctionNodeStyle = {
  width: 18,
  height: 18,
  borderRadius: '50%',
  background: '#f0f4f8',
  border: '3px solid #9ca3af', // Gray color
  cursor: 'pointer',
};

const handleStyle = {
  width: '8px',
  height: '8px',
  background: '#4b5563',
};

function JunctionNode() {
  return (
    <div style={junctionNodeStyle}>
      {/* A single target handle to receive a connection */}
      <Handle
        type="target"
        position={Position.Left}
        id="target"
        style={handleStyle}
      />
      
      {/* Multiple source handles to create branches */}
      <Handle
        type="source"
        position={Position.Top}
        id="source_top"
        style={{ ...handleStyle, top: -5 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="source_right"
        style={handleStyle}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="source_bottom"
        style={{ ...handleStyle, bottom: -5 }}
      />
    </div>
  );
}

export default JunctionNode;
