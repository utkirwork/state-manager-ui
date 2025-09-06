// Improved CSV Importer for Tickets Workflow
export const parseTicketsWorkflowCSV = (csvContent) => {
  try {
    console.log('CSV parsing started, content length:', csvContent.length);
    const lines = csvContent.trim().split('\n');
    console.log('Total lines:', lines.length);
    
    const transitions = [];
    const stateMap = new Map();
    
    // Improved CSV parsing with proper handling of quoted fields
    lines.forEach((line, index) => {
      try {
        // Skip empty lines
        if (!line.trim()) return;
        
        // Parse CSV line properly handling quoted fields
        const parts = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          if (char === '"') {
            inQuotes = !inQuotes;
          } else if (char === ',' && !inQuotes) {
            parts.push(current.trim());
            current = '';
          } else {
            current += char;
          }
        }
        parts.push(current.trim());
        
        console.log(`Line ${index}:`, parts.length, 'parts');
        console.log('Parts:', parts);
        
        if (parts.length >= 6) {
          const transitionName = parts[0] || `Transition ${index}`;
          const transitionId = parts[1] || `trans_${index}`;
          const fromStateName = parts[2] || `From State ${index}`;
          const fromStateId = parts[3] || `from_${index}`;
          const toStateName = parts[4] || `To State ${index}`;
          const toStateId = parts[5] || `to_${index}`;
          // parts[6] contains roles array as string
          
          // Clean up state names (remove quotes if any)
          const cleanFromStateName = fromStateName.replace(/"/g, '');
          const cleanToStateName = toStateName.replace(/"/g, '');
          const cleanTransitionName = transitionName.replace(/"/g, '');
          
          // Parse roles from parts[6] if available
          let roles = ['user']; // Default role
          if (parts[6]) {
            try {
              // Clean up the roles string
              let rolesString = parts[6].trim();
              
              console.log('Parsing roles string:', rolesString);
              
              // Handle different formats:
              // 1. ["role1", "role2"] - proper JSON with quotes
              // 2. [role1, role2] - array without quotes
              // 3. role1 - single role
              
              if (rolesString.startsWith('[') && rolesString.endsWith(']')) {
                // It's an array format
                if (rolesString.includes('"')) {
                  // Has quotes - proper JSON format
                  rolesString = rolesString.replace(/""/g, '"');
                  const parsedRoles = JSON.parse(rolesString);
                  if (Array.isArray(parsedRoles)) {
                    roles = parsedRoles;
                  }
                } else {
                  // No quotes - parse manually
                  const content = rolesString.slice(1, -1); // Remove [ and ]
                  if (content.trim()) {
                    roles = content.split(',').map(role => role.trim());
                  }
                }
                console.log('Parsed roles array:', roles);
              } else {
                // Single role
                roles = [rolesString.replace(/"/g, '')];
                console.log('Single role:', roles);
              }
            } catch (roleError) {
              console.warn('Could not parse roles:', parts[6], roleError);
              // Fallback: treat the whole string as a single role
              roles = [parts[6].replace(/"/g, '').trim()];
            }
          }
          
          // Store state information
          stateMap.set(fromStateId, cleanFromStateName);
          stateMap.set(toStateId, cleanToStateName);
          
          // Add transition
          transitions.push({
            name: cleanTransitionName,
            id: transitionId,
            fromState: fromStateId,
            fromStateName: cleanFromStateName,
            toState: toStateId,
            toStateName: cleanToStateName,
            roles: roles
          });
        }
      } catch (lineError) {
        console.warn('Error parsing line:', index, lineError);
      }
    });
    
    console.log('Parsed states:', stateMap.size);
    console.log('Parsed transitions:', transitions.length);
    console.log('State map:', Array.from(stateMap.entries()));
    console.log('First few transitions:', transitions.slice(0, 3));
    
    return {
      transitions,
      stateMap,
      states: Array.from(stateMap.keys())
    };
  } catch (error) {
    console.error('Error in parseTicketsWorkflowCSV:', error);
    return {
      transitions: [],
      stateMap: new Map(),
      states: []
    };
  }
};

// Improved layout creation
const createSimpleLayout = (states, stateMap) => {
  console.log('Creating layout for', states.length, 'states');
  const positions = new Map();
  const colors = ['#4caf50', '#2196f3', '#ff9800', '#e91e63', '#9c27b0', '#00bcd4', '#795548', '#607d8b'];
  
  // Create a more organized grid layout
  const cols = Math.ceil(Math.sqrt(states.length));
  const rows = Math.ceil(states.length / cols);
  
  states.forEach((stateId, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    
    const x = 200 + col * 250;
    const y = 150 + row * 180;
    const color = colors[index % colors.length];
    
    positions.set(stateId, {
      x: x,
      y: y,
      color: color
    });
    
    console.log(`State ${stateId}: (${x}, ${y})`);
  });
  
  console.log('Layout created with', positions.size, 'positions');
  return positions;
};

// Convert to ReactFlow format
export const convertToReactFlowFormat = (parsedData) => {
  try {
    console.log('Converting to ReactFlow format...');
    const { transitions, stateMap, states } = parsedData;
    
    console.log('Input data:', { states: states.length, transitions: transitions.length, stateMap: stateMap.size });
    
    if (!states || states.length === 0) {
      throw new Error('No states found in data');
    }
    
    // Create simple layout
    const positions = createSimpleLayout(states, stateMap);
    
    // Create nodes
    const nodes = [];
    states.forEach((stateId) => {
      const position = positions.get(stateId) || { x: 100, y: 100, color: '#4caf50' };
      const stateName = stateMap.get(stateId) || stateId;
      
      // Shorten long names for display
      let displayName = stateName;
      if (displayName.length > 25) {
        displayName = displayName.substring(0, 22) + '...';
      }
      
      const node = {
        id: stateId,
        type: 'custom',
        position: { x: position.x, y: position.y },
        data: {
          label: displayName,
          name: stateId,
          fullName: stateName,
          style: position.color,
          backgroundColor: position.color
        }
      };
      
      nodes.push(node);
      console.log('Created node:', node.id, 'at', node.position);
    });
    
    console.log('Created', nodes.length, 'nodes');
    console.log('Sample nodes:', nodes.slice(0, 3));
    
    // Create edges (limit to avoid overcrowding)
    const edges = [];
    const limitedTransitions = transitions.slice(0, 30); // Increased limit
    
    console.log('Creating edges for', limitedTransitions.length, 'transitions');
    console.log('Sample transitions:', limitedTransitions.slice(0, 3));
    
    limitedTransitions.forEach((transition, index) => {
      const sourcePos = positions.get(transition.fromState);
      const targetPos = positions.get(transition.toState);
      
      if (sourcePos && targetPos) {
        let displayLabel = transition.name;
        if (displayLabel.length > 20) {
          displayLabel = displayLabel.substring(0, 17) + '...';
        }
        
        const edge = {
          id: `edge_${index}`,
          source: transition.fromState,
          target: transition.toState,
          type: 'custom',
          animated: false,
          label: displayLabel,
          data: {
            label: displayLabel,
            fullLabel: transition.name,
            name: transition.id,
            roles: transition.roles,
            style: '#2196f3',
            middleOffset: { x: 0, y: 0 }
          }
        };
        
        edges.push(edge);
        console.log('Created edge:', edge.id, 'from', edge.source, 'to', edge.target);
      } else {
        console.warn('Missing position for transition:', transition.fromState, 'or', transition.toState);
      }
    });
    
    console.log('Created', edges.length, 'edges');
    
    const result = {
      nodes,
      edges,
      workflowName: 'Tickets Workflow',
      workflowPrefix: 'ticket_'
    };
    
    console.log('Final result:', result);
    return result;
  } catch (error) {
    console.error('Error in convertToReactFlowFormat:', error);
    // Return minimal working data
    return {
      nodes: [{
        id: 'error_state',
        type: 'custom',
        position: { x: 100, y: 100 },
        data: {
          label: 'Error Loading',
          name: 'error',
          style: '#f44336',
          backgroundColor: '#f44336'
        }
      }],
      edges: [],
      workflowName: 'Error Workflow',
      workflowPrefix: 'error_'
    };
  }
};

// Main import function
export const importTicketsWorkflow = async () => {
  try {
    console.log('Starting CSV import...');
    
    // Read the CSV file
    const response = await fetch('/Tickets Workflow.csv');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const csvContent = await response.text();
    console.log('CSV content loaded, length:', csvContent.length);
    console.log('First 200 chars:', csvContent.substring(0, 200));
    
    // Parse and convert
    const parsedData = parseTicketsWorkflowCSV(csvContent);
    console.log('Parsed data:', parsedData.states.length, 'states,', parsedData.transitions.length, 'transitions');
    
    if (parsedData.states.length === 0) {
      throw new Error('No states found in CSV data');
    }
    
    const workflowData = convertToReactFlowFormat(parsedData);
    console.log('Converted workflow:', workflowData.nodes.length, 'nodes,', workflowData.edges.length, 'edges');
    
    if (workflowData.nodes.length === 0) {
      throw new Error('Failed to create nodes from CSV data');
    }
    
    return workflowData;
  } catch (error) {
    console.error('Error importing tickets workflow:', error);
    
    // Return fallback data instead of throwing
    return {
      nodes: [{
        id: 'fallback_state',
        type: 'custom',
        position: { x: 100, y: 100 },
        data: {
          label: 'Import Failed: ' + error.message,
          name: 'fallback',
          style: '#f44336',
          backgroundColor: '#f44336'
        }
      }],
      edges: [],
      workflowName: 'Fallback Workflow',
      workflowPrefix: 'fallback_'
    };
  }
}; 