import React, { useState, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionLineType,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';

import Toolbar from './components/Toolbar';
import PropertiesPanel from './components/PropertiesPanel';
import WorkflowSaver from './components/WorkflowSaver';
import CustomNode from './components/CustomNode';
import { v4 as uuidv4 } from 'uuid';

const initialNodes = [
  {
    id: 'init',
    type: 'custom',
    position: { x: 250, y: 50 },
    data: { 
      label: 'INIT',
      backgroundColor: '#6ede87'
    },
  },
];

const initialEdges = [];

const nodeTypes = {
  custom: CustomNode,
};

function App() {
  console.log('App component yuklandi');

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedElement, setSelectedElement] = useState(null);
  const [workflowName, setWorkflowName] = useState('Yangi Workflow');
  const [workflowData, setWorkflowData] = useState({
    prefix: 'task_',
    description: ''
  });

  const onConnect = useCallback(
    (params) => {
      console.log('Yangi connection:', params);
      const id = uuidv4();
      const edge = {
        ...params,
        id,
        type: 'straight',
        style: { strokeWidth: 2, stroke: '#666' },
        markerEnd: {
          type: 'arrowclosed',
          color: '#666',
        },
        data: { 
          label: 'Yangi Transition',
          roles: []
        },
        label: 'Yangi Transition',
        labelStyle: { fontSize: 12, fontWeight: 'bold' },
        labelBgStyle: { fill: 'rgba(255,255,255,0.9)', fillOpacity: 0.9 },
        labelBgPadding: [8, 4],
        labelBgBorderRadius: 4
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges]
  );

  const addState = useCallback(() => {
    console.log('State qo\'shilmoqda');
    const id = uuidv4();
    const newNode = {
      id,
      type: 'custom',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: { 
        label: `State ${nodes.length + 1}`,
        backgroundColor: '#ffeb3b'
      },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [nodes.length, setNodes]);

  const deleteSelected = useCallback(() => {
    if (selectedElement) {
      console.log('Element o\'chirilmoqda:', selectedElement);
      if (selectedElement.type === 'node') {
        setNodes((nds) => nds.filter((node) => node.id !== selectedElement.id));
        setEdges((eds) => eds.filter((edge) => 
          edge.source !== selectedElement.id && edge.target !== selectedElement.id
        ));
      } else if (selectedElement.type === 'edge') {
        setEdges((eds) => eds.filter((edge) => edge.id !== selectedElement.id));
      }
      setSelectedElement(null);
    }
  }, [selectedElement, setNodes, setEdges]);

  const updateSelectedElement = useCallback((updates) => {
    if (selectedElement) {
      console.log('Element yangilanmoqda:', selectedElement, updates);
      if (selectedElement.type === 'node') {
        setNodes((nds) =>
          nds.map((node) =>
            node.id === selectedElement.id
              ? { ...node, data: { ...node.data, ...updates } }
              : node
          )
        );
      } else if (selectedElement.type === 'edge') {
        setEdges((eds) =>
          eds.map((edge) =>
            edge.id === selectedElement.id
              ? { 
                  ...edge, 
                  data: { ...edge.data, ...updates }, 
                  label: updates.label || edge.label,
                  labelStyle: { fontSize: 12, fontWeight: 'bold' },
                  labelBgStyle: { fill: 'rgba(255,255,255,0.9)', fillOpacity: 0.9 },
                  labelBgPadding: [8, 4],
                  labelBgBorderRadius: 4
                }
              : edge
          )
        );
      }
    }
  }, [selectedElement, setNodes, setEdges]);

  const onElementClick = useCallback((event, element) => {
    console.log('Element tanlandi:', element);
    const elementType = element.source ? 'edge' : 'node';
    setSelectedElement({ ...element, type: elementType });
  }, []);

  const exportWorkflow = useCallback(() => {
    const workflow = {
      workflow: { 
        name: workflowName,
        prefix: workflowData.prefix,
        description: workflowData.description
      },
      states: nodes.map(node => ({
        id: node.id,
        label: node.data.label,
        name: node.data.name,
        fullName: workflowData.prefix ? `${workflowData.prefix}${node.data.name || node.id}` : (node.data.name || node.id),
        style: node.data.style
      })),
      transitions: edges.map(edge => ({
        id: edge.id,
        label: edge.data?.label || edge.label || 'Transition',
        name: edge.data?.name,
        fullName: workflowData.prefix ? `${workflowData.prefix}${edge.data?.name || edge.id}` : (edge.data?.name || edge.id),
        from: edge.source,
        to: edge.target,
        roles: edge.data?.roles || [],
        style: edge.data?.style
      }))
    };
    console.log('Workflow eksport qilindi:', workflow);
    return workflow;
  }, [nodes, edges, workflowName, workflowData]);

  const updateWorkflow = useCallback((updates) => {
    setWorkflowData(prev => ({ ...prev, ...updates }));
  }, []);

  const loadWorkflow = useCallback((loadedData) => {
    console.log('Workflow yuklanmoqda:', loadedData);
    
    if (loadedData.workflow) {
      if (loadedData.workflow.name) setWorkflowName(loadedData.workflow.name);
      setWorkflowData({
        prefix: loadedData.workflow.prefix || 'task_',
        description: loadedData.workflow.description || ''
      });
    }

    if (loadedData.states) {
      const loadedNodes = loadedData.states.map((state, index) => ({
        id: state.id,
        type: 'custom',
        position: { 
          x: 100 + (index * 200), 
          y: 100 + ((index % 3) * 120) 
        },
        data: { 
          label: state.label,
          name: state.name,
          style: state.style,
          backgroundColor: index === 0 ? '#6ede87' : '#ffeb3b'
        },
      }));
      setNodes(loadedNodes);
    }

    if (loadedData.transitions) {
      const loadedEdges = loadedData.transitions.map(transition => ({
        id: transition.id,
        source: transition.from,
        target: transition.to,
        type: 'straight',
        style: { strokeWidth: 2, stroke: '#666' },
        markerEnd: {
          type: 'arrowclosed',
          color: '#666',
        },
        data: {
          label: transition.label,
          name: transition.name,
          style: transition.style,
          roles: transition.roles || []
        },
        label: transition.label,
        labelStyle: { fontSize: 12, fontWeight: 'bold' },
        labelBgStyle: { fill: 'rgba(255,255,255,0.9)', fillOpacity: 0.9 },
        labelBgPadding: [8, 4],
        labelBgBorderRadius: 4
      }));
      setEdges(loadedEdges);
    }
  }, [setNodes, setEdges]);

  console.log('Hozirgi nodes:', nodes.length, 'edges:', edges.length);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex' }}>
      <Toolbar 
        onAddState={addState}
        onDeleteSelected={deleteSelected}
        selectedElement={selectedElement}
        loadWorkflow={loadWorkflow}
      />
      
      <div style={{ flexGrow: 1, height: '100%' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onElementClick}
          onEdgeClick={onElementClick}
          connectionLineType={ConnectionLineType.Straight}
          defaultEdgeOptions={{
            type: 'straight',
            style: { strokeWidth: 2, stroke: '#666' },
            markerEnd: {
              type: 'arrowclosed',
              color: '#666',
            },
          }}
          fitView
        >
          <Controls />
          <MiniMap />
          <Background variant="dots" gap={12} size={1} />
          <Panel position="top-left">
            <input
              type="text"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 'bold',
                backgroundColor: 'white'
              }}
              placeholder="Workflow nomi"
            />
          </Panel>
        </ReactFlow>
      </div>

      <PropertiesPanel
        selectedElement={selectedElement}
        onUpdate={updateSelectedElement}
        workflowPrefix={workflowData.prefix}
      />

      <WorkflowSaver
        exportWorkflow={exportWorkflow}
        loadWorkflow={loadWorkflow}
        workflowName={workflowName}
        workflowData={workflowData}
        onUpdateWorkflow={updateWorkflow}
      />
    </div>
  );
}

export default App;
