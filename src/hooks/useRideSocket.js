import { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'https://ridesharingbackend-rideshare-app.onrender.com/ws';

// Subscribes to /topic/ride/{rideId}/status and /topic/ride/{rideId}/driver-location
// exactly as published by the backend's WebSocketNotificationService.
export function useRideSocket(rideId, { onStatus, onDriverLocation } = {}) {
  const clientRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!rideId) return undefined;

    const stomp = new Client({
      webSocketFactory: () => new SockJS(WS_URL),
      reconnectDelay: 3000,
      onConnect: () => {
        setConnected(true);
        stomp.subscribe(`/topic/ride/${rideId}/status`, (msg) => {
          onStatus && onStatus(msg.body);
        });
        stomp.subscribe(`/topic/ride/${rideId}/driver-location`, (msg) => {
          try {
            const loc = JSON.parse(msg.body);
            onDriverLocation && onDriverLocation(loc);
          } catch {
            /* ignore malformed payloads */
          }
        });
      },
      onDisconnect: () => setConnected(false),
      onStompError: () => setConnected(false)
    });

    stomp.activate();
    clientRef.current = stomp;

    return () => {
      stomp.deactivate();
      clientRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rideId]);

  return { connected };
}
