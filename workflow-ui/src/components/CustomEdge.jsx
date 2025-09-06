import React from 'react';
import { EdgeLabelRenderer, getSmoothStepPath } from 'reactflow';

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  label,
  selected,
}) => {
  const isHidden = data?.isHidden || false;
  
  // All edges now use the smooth step path for the forking effect
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 15,
    offset: 30,
  });

  const edgeColor = style.stroke || '#6366f1';
  const strokeWidth = selected ? 3 : 2.5;

  return (
    <>
      <path
        id={id}
        style={{
          ...style,
          stroke: edgeColor,
          strokeWidth,
          fill: 'none',
        }}
        d={edgePath}
      />
      
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
            cursor: 'pointer',
            zIndex: 1,
          }}
          className="nodrag nopan"
        >
          {label && !isHidden && (
            <div style={{ backgroundColor: '#f0f4f8', padding: '0 4px', borderRadius: '8px' }}>
              <div style={{
                fontSize: 12,
                fontWeight: 500,
                color: '#444',
                backgroundColor: '#fed7aa',
                padding: '2px 8px',
                borderRadius: '6px',
                border: `1px solid ${selected ? '#ea580c' : '#fb923c'}`,
                boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
              }}>
                {label}
              </div>
            </div>
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  );
};

export default CustomEdge; 