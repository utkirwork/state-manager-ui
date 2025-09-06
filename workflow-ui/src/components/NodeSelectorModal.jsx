import React, { useState } from 'react';
import './NodeSelectorModal.css';

const NodeSelectorModal = ({ nodes, position, onSelect, onClose }) => {
    const [selectedTarget, setSelectedTarget] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedTarget) {
            onSelect(selectedTarget);
        }
    };

    // Position the modal near the source node
    const modalStyle = {
        position: 'absolute',
        top: `${position.y + 60}px`, // Position below the node
        left: `${position.x}px`,
        zIndex: 1001,
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="node-selector-modal" style={modalStyle} onClick={(e) => e.stopPropagation()}>
                <h4>Mavjud State'ga ulash</h4>
                <form onSubmit={handleSubmit}>
                    <select
                        value={selectedTarget}
                        onChange={(e) => setSelectedTarget(e.target.value)}
                        autoFocus
                    >
                        <option value="" disabled>State tanlang...</option>
                        {nodes.map(node => (
                            <option key={node.id} value={node.id}>
                                {node.data.label}
                            </option>
                        ))}
                    </select>
                    <div className="modal-buttons">
                        <button type="button" onClick={onClose}>Bekor qilish</button>
                        <button type="submit" disabled={!selectedTarget}>Ulash</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NodeSelectorModal;
