import React, { useState, useEffect } from 'react';
import { FaCog, FaTag, FaUsers } from 'react-icons/fa';
import TransitionModal from './TransitionModal';

const PropertiesPanel = ({ selectedElement, onUpdate, workflowPrefix }) => {
  const [label, setLabel] = useState('');
  const [name, setName] = useState('');
  const [style, setStyle] = useState('');
  const [roles, setRoles] = useState('');
  const [showTransitionModal, setShowTransitionModal] = useState(false);

  useEffect(() => {
    if (selectedElement) {
      if (selectedElement.type === 'node') {
        setLabel(selectedElement.data?.label || '');
        setName(selectedElement.data?.name || '');
        setStyle(selectedElement.data?.style || '');
        setRoles('');
      } else if (selectedElement.type === 'edge') {
        setLabel(selectedElement.data?.label || selectedElement.label || '');
        setName(selectedElement.data?.name || '');
        setStyle(selectedElement.data?.style || '');
        setRoles((selectedElement.data?.roles || []).join(', '));
      }
    } else {
      setLabel('');
      setName('');
      setStyle('');
      setRoles('');
    }
  }, [selectedElement]);

  const handleLabelChange = (e) => {
    const newLabel = e.target.value;
    setLabel(newLabel);
    if (onUpdate && selectedElement) {
      onUpdate({ label: newLabel });
    }
  };

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setName(newName);
    if (onUpdate && selectedElement) {
      const fullName = workflowPrefix ? `${workflowPrefix}${newName}` : newName;
      onUpdate({ name: newName, fullName: fullName });
    }
  };

  const handleStyleChange = (e) => {
    const newStyle = e.target.value;
    setStyle(newStyle);
    if (onUpdate && selectedElement) {
      onUpdate({ style: newStyle });
    }
  };

  const handleRolesChange = (e) => {
    const newRoles = e.target.value;
    setRoles(newRoles);
    if (onUpdate && selectedElement && selectedElement.type === 'edge') {
      const rolesArray = newRoles.split(',').map(role => role.trim()).filter(role => role);
      onUpdate({ roles: rolesArray });
    }
  };

  const handleTransitionSettingsSave = (settings) => {
    if (onUpdate && selectedElement && selectedElement.type === 'edge') {
      onUpdate({ 
        transitionSettings: settings,
        animation: settings.animation,
        duration: settings.duration,
        sound: settings.sound,
        confirmation: settings.confirmation,
        description: settings.description
      });
    }
  };

  const availableRoles = [
    'ROLE_USER',
    'ROLE_ADMIN', 
    'ROLE_DEVELOPER',
    'ROLE_MANAGER',
    'ROLE_REVIEWER',
    'ROLE_OWNER'
  ];

  const addRole = (role) => {
    const currentRoles = roles ? roles.split(',').map(r => r.trim()) : [];
    if (!currentRoles.includes(role)) {
      const newRoles = [...currentRoles, role].join(', ');
      setRoles(newRoles);
      if (onUpdate && selectedElement && selectedElement.type === 'edge') {
        const rolesArray = newRoles.split(',').map(r => r.trim()).filter(r => r);
        onUpdate({ roles: rolesArray });
      }
    }
  };

  return (
    <div style={{
      width: '300px',
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderLeft: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    }}>
      <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', color: '#333' }}>
        <FaCog /> Xossalar
      </h3>

      {!selectedElement && (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center', 
          color: '#666',
          backgroundColor: '#f0f0f0',
          borderRadius: '6px'
        }}>
          <p>Elementni tanlab xossalarini o'zgartiring</p>
        </div>
      )}

      {selectedElement && (
        <>
          <div style={{ 
            padding: '10px', 
            backgroundColor: selectedElement.type === 'node' ? '#e8f5e8' : '#e3f2fd',
            borderRadius: '6px' 
          }}>
            <strong>
              {selectedElement.type === 'node' ? '🔵 State' : '➡️ Transition'}
            </strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
              ID: {selectedElement.id}
            </p>
          </div>

          <div>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              <FaTag /> Label (Ko'rinadigan nom):
            </label>
            <input
              type="text"
              value={label}
              onChange={handleLabelChange}
              placeholder={selectedElement.type === 'node' ? 'State label' : 'Transition label'}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              🏷️ Name (Kod nomi):
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ color: '#666', fontSize: '12px' }}>
                {workflowPrefix || 'prefix_'}
              </span>
              <input
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder={selectedElement.type === 'node' ? 'state_name' : 'transition_name'}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>
            <small style={{ color: '#666', fontSize: '11px' }}>
              To'liq nom: {workflowPrefix || 'prefix_'}{name || 'name'}
            </small>
          </div>

          <div>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              🎨 Style (CSS rang):
            </label>
            <input
              type="text"
              value={style}
              onChange={handleStyleChange}
              placeholder={selectedElement.type === 'node' ? '#ffeb3b' : '#666'}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            <small style={{ color: '#666', fontSize: '11px' }}>
              Loyihalarda qo'llanilganda ishlatiladi (masalan: #ff0000, blue)
            </small>
          </div>

          {selectedElement.type === 'edge' && (
            <>
              <div>
                <label style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  marginBottom: '8px',
                  fontWeight: 'bold'
                }}>
                  <FaUsers /> Rollar (vergul bilan ajrating):
                </label>
                <textarea
                  value={roles}
                  onChange={handleRolesChange}
                  placeholder="ROLE_USER, ROLE_ADMIN"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    minHeight: '60px',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', fontSize: '14px' }}>
                  Mavjud rollar:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {availableRoles.map(role => (
                    <button
                      key={role}
                      onClick={() => addRole(role)}
                      style={{
                        padding: '4px 8px',
                        fontSize: '12px',
                        backgroundColor: '#2196f3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ 
                padding: '10px', 
                backgroundColor: '#fff3e0', 
                borderRadius: '6px',
                fontSize: '12px'
              }}>
                <strong>From:</strong> {selectedElement.source}<br/>
                <strong>To:</strong> {selectedElement.target}
              </div>

              <button
                onClick={() => setShowTransitionModal(true)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#2196f3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
              >
                ⚙️ Transition Sozlamalari
              </button>
            </>
          )}
        </>
      )}

      <TransitionModal
        isOpen={showTransitionModal}
        onClose={() => setShowTransitionModal(false)}
        transition={selectedElement}
        onSave={handleTransitionSettingsSave}
      />
    </div>
  );
};

export default PropertiesPanel; 