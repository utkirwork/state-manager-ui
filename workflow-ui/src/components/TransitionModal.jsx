import React, { useState, useEffect } from 'react';
import { FaTimes, FaSave } from 'react-icons/fa';

const TransitionModal = ({ isOpen, onClose, transition, onSave }) => {
  const [settings, setSettings] = useState({
    animation: 'fade',
    duration: 300,
    sound: 'none',
    confirmation: false,
    description: ''
  });

  useEffect(() => {
    if (transition && transition.data) {
      setSettings({
        animation: transition.data.animation || 'fade',
        duration: transition.data.duration || 300,
        sound: transition.data.sound || 'none',
        confirmation: transition.data.confirmation || false,
        description: transition.data.description || ''
      });
    }
  }, [transition]);

  const handleSave = () => {
    if (onSave) {
      onSave(settings);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '20px',
        minWidth: '400px',
        maxWidth: '500px',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          borderBottom: '1px solid #eee',
          paddingBottom: '10px'
        }}>
          <h3 style={{ margin: 0, color: '#333' }}>
            ⚙️ Transition Sozlamalari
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
            <FaTimes />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
              🎬 Animatsiya turi:
            </label>
            <select
              value={settings.animation}
              onChange={(e) => setSettings(prev => ({ ...prev, animation: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            >
              <option value="fade">Fade (Yo'qolish)</option>
              <option value="slide">Slide (Sirpanish)</option>
              <option value="zoom">Zoom (Kattalashtirish)</option>
              <option value="none">Animatsiyasiz</option>
            </select>
          </div>

          <div>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
              ⏱️ Davomiyligi (ms):
            </label>
            <input
              type="number"
              value={settings.duration}
              onChange={(e) => setSettings(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
              min="100"
              max="2000"
              step="100"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
              🔊 Ovoz effekti:
            </label>
            <select
              value={settings.sound}
              onChange={(e) => setSettings(prev => ({ ...prev, sound: e.target.value }))}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            >
              <option value="none">Ovozsiz</option>
              <option value="beep">Beep</option>
              <option value="click">Click</option>
              <option value="success">Success</option>
              <option value="error">Error</option>
            </select>
          </div>

          <div>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontWeight: 'bold'
            }}>
              <input
                type="checkbox"
                checked={settings.confirmation}
                onChange={(e) => setSettings(prev => ({ ...prev, confirmation: e.target.checked }))}
              />
              ✅ Tasdiqlash kerak
            </label>
            <small style={{ color: '#666', marginLeft: '24px' }}>
              Transition bajarilishidan oldin foydalanuvchidan tasdiqlash so'raladi
            </small>
          </div>

          <div>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
              📝 Tavsif:
            </label>
            <textarea
              value={settings.description}
              onChange={(e) => setSettings(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Transition haqida qo'shimcha ma'lumot..."
              rows="3"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                resize: 'vertical'
              }}
            />
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: '10px',
          marginTop: '20px',
          justifyContent: 'flex-end',
          borderTop: '1px solid #eee',
          paddingTop: '15px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Bekor qilish
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <FaSave /> Saqlash
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransitionModal; 