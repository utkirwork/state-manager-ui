import React from 'react';

const WorkflowLegend = ({ isVisible, onToggle }) => {
  const groups = [
    { 
      name: 'Start', 
      color: '#4caf50', 
      description: 'Boshlang\'ich holatlar (Bug Registered, New)',
      icon: '▶️'
    },
    { 
      name: 'Management', 
      color: '#2196f3', 
      description: 'Manager ko\'rib chiqish bosqichlari',
      icon: '⚙️'
    },
    { 
      name: 'Analysis', 
      color: '#9c27b0', 
      description: 'Analytic ko\'rib chiqish va test',
      icon: '🔬'
    },
    { 
      name: 'Development', 
      color: '#ff9800', 
      description: 'Developer va Team Lead jarayoni',
      icon: '💻'
    },
    { 
      name: 'Testing', 
      color: '#e91e63', 
      description: 'Support test va tekshirish',
      icon: '🧪'
    },
    { 
      name: 'Deployment', 
      color: '#f44336', 
      description: 'Production ga deploy qilish',
      icon: '🚀'
    },
    { 
      name: 'Completed', 
      color: '#00bcd4', 
      description: 'Yakunlangan holatlar (Solved, Done)',
      icon: '✅'
    },
    { 
      name: 'Rejected', 
      color: '#795548', 
      description: 'Rad etilgan yoki to\'xtatilgan',
      icon: '❌'
    },
    { 
      name: 'Process', 
      color: '#607d8b', 
      description: 'Boshqa jarayon holatlari',
      icon: '⭕'
    }
  ];

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={onToggle}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          padding: '12px',
          backgroundColor: '#2196f3',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(33, 150, 243, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '55px',
          height: '55px',
          transition: 'all 0.3s ease',
          transform: isVisible ? 'rotate(180deg)' : 'rotate(0deg)',
          fontSize: '20px'
        }}
        title="Workflow Legend"
      >
        ℹ️
      </button>

      {/* Legend panel */}
      {isVisible && (
        <div style={{
          position: 'fixed',
          top: '85px',
          right: '20px',
          zIndex: 1000,
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          minWidth: '320px',
          maxWidth: '380px',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          <h3 style={{ 
            margin: '0 0 15px 0', 
            color: '#333',
            fontSize: '18px',
            fontWeight: 'bold',
            textAlign: 'center',
            borderBottom: '2px solid #f0f0f0',
            paddingBottom: '10px'
          }}>
            🎫 Tickets Workflow
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {groups.map((group, index) => (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '8px',
                  border: '1px solid #f0f0f0',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  backgroundColor: group.color,
                  borderRadius: '6px',
                  color: 'white',
                  fontSize: '16px'
                }}>
                  {group.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontWeight: 'bold', 
                    fontSize: '14px',
                    color: '#333',
                    marginBottom: '2px'
                  }}>
                    {group.name}
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    color: '#666',
                    lineHeight: '1.3'
                  }}>
                    {group.description}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '20px',
            padding: '12px',
            backgroundColor: '#e3f2fd',
            borderRadius: '8px',
            fontSize: '12px',
            color: '#1976d2',
            lineHeight: '1.4'
          }}>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
              📊 Workflow Ma'lumotlari:
            </div>
            <ul style={{ margin: '5px 0', paddingLeft: '16px' }}>
              <li>Real loyiha ma'lumotlari CSV dan import qilindi</li>
              <li>Asosiy workflow yo'nalishlari ko'rsatilgan</li>
              <li>Chap-o'ngdan: Start → Management → ... → Completed</li>
              <li>Rejection loop-lar soddalashtirilgan</li>
            </ul>
          </div>

          <div style={{
            marginTop: '15px',
            padding: '12px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
            fontSize: '12px',
            color: '#f57c00',
            lineHeight: '1.4'
          }}>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
              💡 Foydalanish:
            </div>
            <ul style={{ margin: '5px 0', paddingLeft: '16px' }}>
              <li>State-larni drag qilib joylashtirishni o'zgartiring</li>
              <li>Transition chiziqlarini egilib shakllantiring</li>
              <li>Ranglarni Properties panel-dan o'zgartiring</li>
              <li>Zoom va pan bilan katta workflow-ni ko'ring</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default WorkflowLegend; 