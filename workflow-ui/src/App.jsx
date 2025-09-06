import React, { useState, useCallback, useEffect } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';

import CustomNode from './components/CustomNode';
import CustomEdge from './components/CustomEdge';
import JunctionNode from './components/JunctionNode'; // JunctionNode'ni import qilish
import Toolbar from './components/Toolbar';
import WorkflowSaver from './components/WorkflowSaver';
import PropertiesPanel from './components/PropertiesPanel';
import WorkflowLegend from './components/WorkflowLegend';
import NodeSelectorModal from './components/NodeSelectorModal';
import { v4 as uuidv4 } from 'uuid';
import './App.css'; // Global CSS faylini import qilish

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

const edgeTypes = {
  custom: CustomEdge,
};

function App() {
  console.log('App component yuklandi');

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const { setViewport, zoomIn, zoomOut } = useReactFlow();
  const [selectedElement, setSelectedElement] = useState(null);
  const [showProperties, setShowProperties] = useState(false);
  const [showLegend, setShowLegend] = useState(false);
  const [workflowName, setWorkflowName] = useState('Yangi Workflow');
  const [isCreatingTransition, setIsCreatingTransition] = useState(false);
  const [transitionSource, setTransitionSource] = useState(null);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [hiddenEdges, setHiddenEdges] = useState(new Set());
  const [nodeSelectorInfo, setNodeSelectorInfo] = useState(null);


  const onNodesChange = useCallback(
      (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
      [setNodes]
  );

  const onEdgesChange = useCallback(
      (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
      [setEdges]
  );

  const onNodeClick = useCallback((event, node) => {
      setSelectedElement(node);
      console.log('Node clicked:', node);
  }, []);

  const onEdgeClick = useCallback((event, edge) => {
      setSelectedElement(edge);
    console.log('Edge clicked:', edge);
    // Select edge for properties panel
    setShowProperties(true);

    // Toggle single edge visibility
    toggleEdgeVisibility(edge.id);
  }, [toggleEdgeVisibility]);

  // Pane bo'sh joyiga bosilganda
  const onPaneClick = useCallback(() => {
    console.log('Pane bosildi - selection tozalanmoqda');
    setSelectedElement(null);
    setConnectingNode(null); // Cancel connecting mode on pane click
    
    // Transition yaratish rejimini bekor qilish
    if (isCreatingTransition) {
      setIsCreatingTransition(false);
      setTransitionSource(null);
      console.log('Transition yaratish rejimi bekor qilindi');
    }
  }, [isCreatingTransition]);

  const createTransition = useCallback((sourceNode, targetNode) => {
    const newEdge = {
      id: `edge_${uuidv4()}`,
      source: sourceNode.id,
      target: targetNode.id,
      type: 'custom',
      style: {
        strokeWidth: 3,
        stroke: '#2196f3',
        strokeDasharray: '0'
      },
      data: {
        label: `Transition ${sourceNode.data.label} → ${targetNode.data.label}`,
        name: `transition_${sourceNode.id}_to_${targetNode.id}`,
        roles: [],
        controlOffset: { x: 0, y: 0 },
        type: 'forward'
      },
      label: `Transition ${sourceNode.data.label} → ${targetNode.data.label}`
    };

    setEdges((eds) => addEdge(newEdge, eds));
    console.log('Yangi transition yaratildi:', newEdge);
    
    // Transition yaratish rejimini yakunlash
    setIsCreatingTransition(false);
    setTransitionSource(null);
  }, [setEdges]);

  // Child state yaratish funksiyasi
  const addChildState = useCallback((parentId) => {
    console.log('addChildState chaqirildi, parentId:', parentId);
    console.log('Mavjud nodes:', nodes);
    const parentNode = nodes.find(node => node.id === parentId);
    console.log('Parent node topildi:', parentNode);
    if (!parentNode) {
      console.error('Parent node topilmadi!');
      return;
    }

    const newStateId = `state_${uuidv4()}`;
    const newState = {
      id: newStateId,
      type: 'custom',
      position: {
        x: parentNode.position.x + 200,
        y: parentNode.position.y
      },
      data: {
        label: `Yangi State ${nodes.length + 1}`,
        backgroundColor: '#ffeb3b'
      }
    };

    // Yangi state qo'shish
    setNodes((nds) => [...nds, newState]);

    // Parent va child o'rtasida transition yaratish
    const newEdge = {
      id: `edge_${uuidv4()}`,
      source: parentId,
      target: newStateId,
      type: 'custom',
      data: {
        label: `Transition ${parentNode.data.label} → ${newState.data.label}`,
        type: 'forward', // All new child states are forward
        controlOffset: { x: 0, y: 0 },
      },
    };

    setEdges((eds) => addEdge(newEdge, eds));
    console.log('Child state yaratildi:', newState);
  }, [nodes, setNodes, setEdges]);

  // Sibling state yaratish funksiyasi
  const addSiblingState = useCallback((siblingId) => {
    const siblingNode = nodes.find(node => node.id === siblingId);
    if (!siblingNode) return;

    const newStateId = `state_${uuidv4()}`;
    const newState = {
      id: newStateId,
      type: 'custom',
      position: {
        x: siblingNode.position.x,
        y: siblingNode.position.y + 150
      },
      data: {
        label: `Yangi State ${nodes.length + 1}`,
        backgroundColor: '#ffeb3b'
      }
    };

    // Yangi state qo'shish
    setNodes((nds) => [...nds, newState]);
    console.log('Sibling state yaratildi:', newState);
  }, [nodes, setNodes]);

  // Keyboard shortcut'lar
  const handleKeyDown = useCallback((event) => {
    if (selectedElement && selectedElement.type === 'node') {
      if (event.key === 'Tab') {
        event.preventDefault();
        addChildState(selectedElement.id);
        console.log('Tab bosildi - child state yaratildi');
      } else if (event.key === 'Enter') {
        event.preventDefault();
        addSiblingState(selectedElement.id);
        console.log('Enter bosildi - sibling state yaratildi');
      }
    }
  }, [selectedElement, addChildState, addSiblingState]);

  // Custom event listener'lar
  useEffect(() => {
    const handleAddChildState = (event) => {
      console.log('Custom event qabul qilindi:', event.detail);
      addChildState(event.detail.nodeId);
    };

    const handleAddSiblingState = (event) => {
      console.log('Custom event qabul qilindi:', event.detail);
      addSiblingState(event.detail.nodeId);
    };

    const handleStartConnection = (event) => {
      startConnection(event.detail.nodeId);
    };

    const handleOpenNodeSelector = (event) => {
      const { nodeId, position } = event.detail;
      setNodeSelectorInfo({ sourceNodeId: nodeId, position });
    };

    const handleDeleteElement = (event) => {
      const { elementId, elementType } = event.detail;
      if (elementType === 'node') {
        setNodes((nds) => nds.filter((n) => n.id !== elementId));
        // Also remove edges connected to this node
        setEdges((eds) => eds.filter((e) => e.source !== elementId && e.target !== elementId));
      } else {
        setEdges((eds) => eds.filter((e) => e.id !== elementId));
      }
      setSelectedElement(null);
    };

    window.addEventListener('addChildState', handleAddChildState);
    window.addEventListener('addSiblingState', handleAddSiblingState);
    window.addEventListener('startConnection', handleStartConnection);
    window.addEventListener('openNodeSelector', handleOpenNodeSelector);
    window.addEventListener('deleteElement', handleDeleteElement);

    return () => {
      window.removeEventListener('addChildState', handleAddChildState);
      window.removeEventListener('addSiblingState', handleAddSiblingState);
      window.removeEventListener('startConnection', handleStartConnection);
      window.removeEventListener('openNodeSelector', handleOpenNodeSelector);
      window.removeEventListener('deleteElement', handleDeleteElement);
    };
  }, [addChildState, addSiblingState, startConnection]);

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
                  label: updates.label || edge.label
                }
              : edge
          )
        );
      }
    }
  }, [selectedElement, setNodes, setEdges]);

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
        style: edge.data?.style,
        controlOffset: edge.data?.controlOffset || { x: 0, y: 0 }
      }))
    };
    console.log('Workflow eksport qilindi:', workflow);
    return workflow;
  }, [nodes, edges, workflowName, workflowData]);

  const updateWorkflow = useCallback((updates) => {
    setWorkflowData(prev => ({ ...prev, ...updates }));
  }, []);

  const loadWorkflow = useCallback((loadedData) => {
    console.log('=== WORKFLOW LOADING STARTED ===');
    console.log('Loaded data:', loadedData);
    
    if (loadedData.workflow) {
      console.log('Setting workflow info:', loadedData.workflow);
      if (loadedData.workflow.name) setWorkflowName(loadedData.workflow.name);
      setWorkflowData({
        prefix: loadedData.workflow.prefix || 'task_',
        description: loadedData.workflow.description || ''
      });
    }

    // Handle both old format (states/transitions) and new format (nodes/edges)
    if (loadedData.nodes && loadedData.edges) {
      // New format from CSV importer
      console.log('=== LOADING NEW FORMAT (CSV) ===');
      console.log('Nodes count:', loadedData.nodes.length);
      console.log('Edges count:', loadedData.edges.length);
      console.log('Sample nodes:', loadedData.nodes.slice(0, 3));
      console.log('Sample edges:', loadedData.edges.slice(0, 3));
      
      // Directly set the nodes and edges
      console.log('Setting nodes and edges...');
      setNodes(loadedData.nodes);
      setEdges(loadedData.edges);
      console.log('=== NODES AND EDGES SET ===');
      
    } else if (loadedData.states) {
      // Old format from JSON files
      console.log('=== LOADING OLD FORMAT (JSON) ===');
      console.log('States count:', loadedData.states.length);
      console.log('Transitions count:', loadedData.transitions?.length || 0);
      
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
      
      console.log('Created nodes:', loadedNodes.length);
      setNodes(loadedNodes);

      if (loadedData.transitions) {
        // Group transitions by source to handle multiple transitions from same state
        const transitionsBySource = {};
        loadedData.transitions.forEach(transition => {
          if (!transitionsBySource[transition.from]) {
            transitionsBySource[transition.from] = [];
          }
          transitionsBySource[transition.from].push(transition);
        });

        const loadedEdges = loadedData.transitions.map((transition, index) => {
          const isBackward = transition.type === 'backward';
          const sourceTransitions = transitionsBySource[transition.from];
          const transitionIndex = sourceTransitions.findIndex(t => t.id === transition.id);
          
          // Calculate offset for multiple transitions from same source
          let controlOffset = transition.controlOffset || { x: 0, y: 0 };
          if (sourceTransitions.length > 1) {
            const spacing = 40; // Space between parallel transitions
            const offsetX = (transitionIndex - (sourceTransitions.length - 1) / 2) * spacing;
            controlOffset = { ...controlOffset, x: offsetX };
          }

          return {
            id: transition.id,
            source: transition.from,
            target: transition.to,
            type: 'custom',
            style: { 
              strokeWidth: isBackward ? 2 : 3, 
              stroke: transition.style || '#2196f3',
              strokeDasharray: transition.strokeDasharray || (isBackward ? '5,5' : '0'),
              strokeOpacity: isBackward ? 0.7 : 1
            },
            data: {
              label: transition.label,
              name: transition.name,
              style: transition.style,
              roles: transition.roles || [],
              controlOffset: controlOffset,
              type: transition.type || 'forward'
            },
            label: transition.label
          };
        });
        
        console.log('Created edges:', loadedEdges.length);
        setEdges(loadedEdges);
      }
    }
    
    console.log('=== WORKFLOW LOADING COMPLETED ===');
  }, [setNodes, setEdges]);

  const handleConnectToExisting = useCallback((targetNodeId) => {
    if (!nodeSelectorInfo) return;

    const { sourceNodeId } = nodeSelectorInfo;
    const sourceNode = nodes.find(n => n.id === sourceNodeId);
    const targetNode = nodes.find(n => n.id === targetNodeId);

    if (!sourceNode || !targetNode) {
      console.error("Source or target node not found for portal creation!");
      setNodeSelectorInfo(null);
      return;
    }

    const newPortalNode = {
      id: `portal-${sourceNodeId}-${targetNodeId}-${Date.now()}`,
      type: 'custom',
      position: { x: sourceNode.position.x + 250, y: sourceNode.position.y + 50 * (nodes.filter(n => n.position.x === sourceNode.position.x + 250).length) },
      data: { label: `${targetNode.data.label}`, isPortal: true, originalId: targetNodeId }
    };

    const newEdge = {
      id: `e-${sourceNodeId}-${newPortalNode.id}`,
      source: sourceNodeId,
      target: newPortalNode.id,
      type: 'smoothstep',
      data: { label: 'Portal Link', isHidden: false }
    };

    setNodes(nds => [...nds, newPortalNode]);
    setEdges(eds => addEdge(newEdge, eds));
    setNodeSelectorInfo(null); // Close the modal
  }, [nodes, nodeSelectorInfo, setNodes, setEdges]);

  console.log('Hozirgi nodes:', nodes.length, 'edges:', edges.length);
  console.log('Current nodes:', nodes);
  console.log('Current edges:', edges);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex' }}>
      {nodeSelectorInfo && (
        <NodeSelectorModal
          nodes={nodes.filter(n => n.id !== nodeSelectorInfo.sourceNodeId && !n.data.isPortal)}
          sourceNodeId={nodeSelectorInfo.sourceNodeId}
          position={nodeSelectorInfo.position}
          onSelect={handleConnectToExisting}
          onClose={() => setNodeSelectorInfo(null)}
        />
      )}
      <Toolbar
        onAddState={addChildState}
        onDeleteSelected={deleteSelected}
        selectedElement={selectedElement}
        loadWorkflow={loadWorkflow}
        isCreatingTransition={isCreatingTransition}
        onCancelTransition={() => {
          setIsCreatingTransition(false);
          setTransitionSource(null);
        }}
      />
      
      <div style={{ flexGrow: 1, height: '100%' }}>
        <div onKeyDown={handleKeyDown} tabIndex={0} style={{ width: '100%', height: '100%' }}>
          <ReactFlow
            nodes={nodes.map(node => ({
              ...node,
              data: {
                ...node.data,
                isCreatingTransition,
                isTransitionSource: transitionSource?.id === node.id
              },
            }))}
            edges={edges.map(edge => ({
              ...edge,
              data: {
                ...edge.data,
                isHidden: hiddenEdges.has(edge.id)
              }
            }))}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick} // Yangi onNodeClick logikasi
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
          
          {/* Ulanish rejimi uchun overlay */}
          {connectingNode && (
            <div className="connecting-overlay">
              <div className="connecting-prompt">
                Ulash uchun boshqa state tanlang...
                <button onClick={() => setConnectingNode(null)} className="cancel-button">
                  Bekor qilish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <WorkflowSaver
        exportWorkflow={exportWorkflow}
        loadWorkflow={loadWorkflow}
        workflowName={workflowName}
        workflowData={workflowData}
        onUpdateWorkflow={updateWorkflow}
      />
      
      <WorkflowLegend 
        isVisible={showLegend}
        onToggle={() => setShowLegend(!showLegend)}
      />
      
      {showProperties && selectedElement && (
        <PropertiesPanel
          element={selectedElement}
          onClose={() => setShowProperties(false)}
          onUpdate={updateSelectedElement}
        />
      )}
    </div>
  );
}

export default App;
