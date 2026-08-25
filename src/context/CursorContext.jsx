import React, { createContext, useContext, useState } from 'react';

const CursorContext = createContext({
  cursorState: { text: '', variant: 'default', color: '#00FFA8' },
  setCursor: () => {},
  resetCursor: () => {}
});

export function CursorProvider({ children }) {
  const [cursorState, setCursorState] = useState({
    text: '',
    variant: 'default', // 'default' | 'hover' | 'magnetic' | 'project' | 'text'
    color: '#00FFA8'
  });

  const setCursor = (options) => {
    if (typeof options === 'string') {
      setCursorState({ text: '', variant: options, color: '#00FFA8' });
    } else {
      setCursorState({
        text: options.text || '',
        variant: options.variant || 'hover',
        color: options.color || '#00FFA8'
      });
    }
  };

  const resetCursor = () => {
    setCursorState({ text: '', variant: 'default', color: '#00FFA8' });
  };

  return (
    <CursorContext.Provider value={{ cursorState, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
