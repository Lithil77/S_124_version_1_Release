import React from 'react';
import useOnlineStatus from './OnlineStatus';
function NetworkStatusProvider({ children }) {
  const isOnline = useOnlineStatus();

  return (
    <>
      {!isOnline && (
        <div style={bannerStyle}>
          You are offline. Please check your internet connection.
        </div>
      )}
      {children}
    </>
  );
}

const bannerStyle = {
  position: 'fixed',
  top: 0,
  width: '100%',
  backgroundColor: '#ff4d4d',
  color: '#fff',
  textAlign: 'center',
  padding: '10px',
  zIndex: 1000,
};

export default NetworkStatusProvider;
