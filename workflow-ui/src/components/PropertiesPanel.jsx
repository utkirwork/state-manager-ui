import React, { useState, useEffect } from 'react';

const PropertiesPanel = ({ element, onClose, onUpdate }) => {
  const [label, setLabel] = useState('');
  const [name, setName] = useState('');
  const [style, setStyle] = useState('');
  const [roles, setRoles] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Predefined colors for quick selection
  const predefinedColors = [
    '#ff5722', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3',
    '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39',
    '#ffeb3b', '#ffc107', '#ff9800', '#ff5722', '#795548', '#9e9e9e',
    '#607d8b', '#000000', '#ffffff', '#f44336'
  ];

  useEffect(() => {
    if (element) {
      if (element.type === 'node') {
        setLabel(element.data?.label || '');
        setName(element.data?.name || '');
        setStyle(element.data?.style || element.data?.backgroundColor || '');
        setRoles('');
      } else if (element.type === 'edge') {
        setLabel(element.data?.label || element.label || '');
        setName(element.data?.name || '');
        setStyle(element.data?.style || '');
        setRoles((element.data?.roles || []).join(', '));
      }
    } else {
      setLabel('');
      setName('');
      setStyle('');
      setRoles('');
    }
  }, [element]);

  const handleLabelChange = (e) => {
    const newLabel = e.target.value;
    setLabel(newLabel);
    if (onUpdate && element) {
      onUpdate({ label: newLabel });
    }
  };

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setName(newName);
    if (onUpdate && element) {
      onUpdate({ name: newName });
    }
  };

  const handleStyleChange = (newColor) => {
    setStyle(newColor);
    if (onUpdate && element) {
      if (element.type === 'node') {
        onUpdate({ style: newColor, backgroundColor: newColor });
      } else {
        onUpdate({ style: newColor });
      }
    }
  };

  const handleColorInputChange = (e) => {
    const newColor = e.target.value;
    handleStyleChange(newColor);
  };

  const handleRolesChange = (e) => {
    const newRoles = e.target.value;
    setRoles(newRoles);
    if (onUpdate && element && element.type === 'edge') {
      const rolesArray = newRoles.split(',').map(role => role.trim()).filter(role => role);
      onUpdate({ roles: rolesArray });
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
      if (onUpdate && element && element.type === 'edge') {
        const rolesArray = newRoles.split(',').map(r => r.trim()).filter(r => r);
        onUpdate({ roles: rolesArray });
      }
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '0',
      right: '0',
      width: '320px',
      height: '100vh',
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderLeft: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      overflowY: 'auto',
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, color: '#333' }}>
          ⚙️ Xossalar
        </h3>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '18px',
            cursor: 'pointer',
            color: '#666'
          }}
        >
          ✕
        </button>
      </div>

      {!element && (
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

      {element && (
        <>
          <div style={{ 
            padding: '10px', 
            backgroundColor: element.type === 'node' ? '#e8f5e8' : '#e3f2fd',
            borderRadius: '6px' 
          }}>
            <strong>
              {element.type === 'node' ? '🔵 State' : '➡️ Transition'}
            </strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
              ID: {element.id}
            </p>
          </div>

          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              🏷️ Label (Ko'rinadigan nom):
            </label>
            <input
              type="text"
              value={label}
              onChange={handleLabelChange}
              placeholder={element.type === 'node' ? 'State label' : 'Transition label'}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              📝 Name (Kod nomi):
            </label>
            <input
              type="text"
              value={name}
              onChange={handleNameChange}
              placeholder={element.type === 'node' ? 'state_name' : 'transition_name'}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold'
            }}>
              🎨 Rang (Color):
            </label>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="color"
                value={style || '#2196f3'}
                onChange={handleColorInputChange}
                style={{
                  width: '50px',
                  height: '40px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              />
              <input
                type="text"
                value={style}
                onChange={handleColorInputChange}
                placeholder={element.type === 'node' ? '#ffeb3b' : '#2196f3'}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                style={{
                  padding: '10px',
                  backgroundColor: '#2196f3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                🎨
              </button>
            </div>

            {showColorPicker && (
              <div style={{
                padding: '10px',
                backgroundColor: '#fff',
                border: '1px solid #ddd',
                borderRadius: '6px',
                marginBottom: '8px'
              }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold' }}>
                  Tayyor ranglar:
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(6, 1fr)',
                  gap: '4px'
                }}>
                  {predefinedColors.map((color, index) => (
                    <div
                      key={index}
                      onClick={() => handleStyleChange(color)}
                      style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: color,
                        border: style === color ? '3px solid #333' : '1px solid #ddd',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {element.type === 'edge' && (
            <>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold'
                }}>
                  👥 Rollar (vergul bilan ajrating):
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
                    resize: 'vertical',
                    boxSizing: 'border-box'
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
                <strong>From:</strong> {element.source}<br/>
                <strong>To:</strong> {element.target}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default PropertiesPanel; 