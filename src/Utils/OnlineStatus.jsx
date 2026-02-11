import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { S124NavWarnGeoserverUrl,S124NavigationalwarningsAPIUrl } from '../appConfig';
// Custom hook to check internet connection
function useInternetConnection() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  return isOnline;
}

// Custom hook to check API, database, and GeoServer
function checkAPIStatus() {
  const [status, setStatus] = useState({
    api: true,
    database: true,
    geoServer: true,
  });

  const checkServices = async () => {
    try {
      const geoResponse = await axios.get(`${S124NavWarnGeoserverUrl}/geoserver`);
      setStatus((prevStatus) => ({ ...prevStatus, geoServer: geoResponse.status === 200 }));
    } catch {
      setStatus((prevStatus) => ({ ...prevStatus, geoServer: false }));
    }

    try {
      const apiResponse = await axios.get(`${S124NavigationalwarningsAPIUrl}/v3/api-docs`);
      setStatus((prevStatus) => ({ ...prevStatus, api: apiResponse.status === 200 }));
    } catch {
      setStatus((prevStatus) => ({ ...prevStatus, api: false }));
    }
  };

  useEffect(() => {
    const interval = setInterval(checkServices, 5000); // Check every 10 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  return status;
}

function Onlinestatus() {
  const isOnline = useInternetConnection();
  const checkApiStatus = checkAPIStatus();

  useEffect(() => {
    if (!isOnline) toast.warn('No internet connection detected. Some features may be unavailable');
    else if (!checkApiStatus.geoServer) toast.warn('Geoserver URL is down, Please try after sometime.');
    else if (!checkApiStatus.api) toast.warn(`API'S URL is down, Please try after sometime.`);
  }, [isOnline, checkApiStatus.geoServer, checkApiStatus.api]);

  return (
    <></>
   
  );
}

export default Onlinestatus;
