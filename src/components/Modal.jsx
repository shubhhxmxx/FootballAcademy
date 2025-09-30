import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, content = [], color = '#007bff' }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(5px)',
        animation: 'fadeIn 0.3s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
          borderRadius: '20px',
          maxWidth: '600px',
          width: '90%',
          maxHeight: '85vh',
          overflow: 'hidden',
          boxShadow: `0 25px 50px rgba(0, 0, 0, 0.3), 0 0 0 1px ${color}20`,
          transform: 'scale(1)',
          transition: 'all 0.3s ease',
          animation: 'modalSlide 0.4s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
          color: 'white',
          padding: '25px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ 
            margin: 0, 
            fontSize: '24px',
            fontWeight: '600',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            {title}
          </h2>
          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              backdropFilter: 'blur(10px)'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.3)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ 
          padding: '30px', 
          maxHeight: '400px', 
          overflowY: 'auto',
          background: '#fff'
        }}>
          {content.map((item, index) => (
            <div key={index} style={{
              padding: '12px 0',
              borderBottom: index < content.length - 1 ? `1px solid ${color}20` : 'none',
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#333',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = `${color}08`;
              e.target.style.paddingLeft = '10px';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.paddingLeft = '0px';
            }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ 
          padding: '25px 30px', 
          textAlign: 'center',
          borderTop: `1px solid ${color}20`,
          background: '#f8f9fa'
        }}>
          <button 
            onClick={onClose}
            style={{
              background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: `0 4px 15px ${color}30`
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = `0 6px 20px ${color}40`;
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0px)';
              e.target.style.boxShadow = `0 4px 15px ${color}30`;
            }}
          >
            Close
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes modalSlide {
          from { 
            opacity: 0; 
            transform: translateY(-30px) scale(0.95);
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Modal;