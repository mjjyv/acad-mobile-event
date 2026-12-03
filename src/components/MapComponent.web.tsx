import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { MAP_PIN_COLORS } from '../data/mockData';
import { EventItem } from '../types';
import { COLORS } from '../theme/tokens';

export interface MapComponentRef {
  animateToRegion: (
    region: { latitude: number; longitude: number; latitudeDelta?: number },
    duration?: number
  ) => void;
}

interface MapComponentProps {
  events: EventItem[];
  selectedEventId: string | null;
  onSelectEvent: (event: EventItem) => void;
  initialRegion: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  showsUserLocation?: boolean;
}

const SVG_ICONS: Record<string, string> = {
  sports:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  music:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>',
  food:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18M17 3c2 2 3 5 3 8h-3"/></svg>',
  art:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 2a10 10 0 0 0 0 20c1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.6-.4-.4-.6-.9-.6-1.5 0-1.1.9-2 2-2H17a5 5 0 0 0 5-5c0-3.9-4.5-7.4-10-7.4zm-4.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>',
};

export const MapComponent = forwardRef<MapComponentRef, MapComponentProps>(
  ({ events, selectedEventId, onSelectEvent, initialRegion }, ref) => {
    const iframeRef = useRef<HTMLIFrameElement | null>(null);
    const eventsRef = useRef(events);
    eventsRef.current = events;

    const serializedEvents = useMemo(
      () =>
        events.map((ev) => ({
          id: ev.id,
          title: ev.title,
          category: ev.category,
          color: MAP_PIN_COLORS[ev.category] || COLORS.primary,
          icon: SVG_ICONS[ev.category] || SVG_ICONS.music,
          lat: ev.coordinate.latitude,
          lng: ev.coordinate.longitude,
        })),
      [events]
    );

    const srcDoc = useMemo(() => {
      const initialMarkersJson = JSON.stringify(serializedEvents);
      return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<style>
  html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #F3F4F7; overflow: hidden; }
  .leaflet-control-attribution { font-size: 9px; opacity: 0.65; }
  .eh-pin-wrap { display: flex; flex-direction: column; align-items: center; }
  .eh-pin-card {
    width: 44px; height: 44px; border-radius: 14px; background: #fff;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 14px rgba(46,46,79,0.16); border: 1px solid #F0F1F8;
    transition: transform 0.18s ease, border-color 0.18s ease;
  }
  .eh-pin-card.active { transform: scale(1.15); border: 2px solid #5669FF; }
  .eh-pin-badge {
    width: 34px; height: 34px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
  }
  .eh-pin-tip {
    width: 0; height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 7px solid #fff;
    margin-top: -1px;
  }
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  var initialData = ${initialMarkersJson};
  var map = L.map('map', { zoomControl: false }).setView([${initialRegion.latitude}, ${initialRegion.longitude}], 14);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  var markersLayer = L.layerGroup().addTo(map);
  var activeId = ${JSON.stringify(selectedEventId)};
  var currentEvents = initialData;

  function renderMarkers(list, selectedId) {
    markersLayer.clearLayers();
    list.forEach(function(ev) {
      var isSel = ev.id === selectedId;
      var html = '<div class="eh-pin-wrap">' +
        '<div class="eh-pin-card' + (isSel ? ' active' : '') + '">' +
        '<div class="eh-pin-badge" style="background:' + ev.color + '">' + ev.icon + '</div>' +
        '</div><div class="eh-pin-tip"></div></div>';
      var icon = L.divIcon({
        className: '',
        html: html,
        iconSize: [44, 51],
        iconAnchor: [22, 51]
      });
      var m = L.marker([ev.lat, ev.lng], { icon: icon });
      m.on('click', function() {
        window.parent.postMessage({ type: 'EVENTHUB_SELECT_PIN', eventId: ev.id }, '*');
      });
      m.addTo(markersLayer);
    });
  }

  renderMarkers(currentEvents, activeId);

  window.addEventListener('message', function(e) {
    var data = e.data || {};
    if (data.type === 'EVENTHUB_UPDATE_MARKERS') {
      currentEvents = data.events || currentEvents;
      activeId = data.selectedEventId;
      renderMarkers(currentEvents, activeId);
    } else if (data.type === 'EVENTHUB_PAN_TO') {
      map.flyTo([data.latitude, data.longitude], data.zoom || 15, { duration: 0.55 });
    }
  });
</script>
</body>
</html>`;
    }, []); // Initial html built once; subsequent updates use postMessage

    useEffect(() => {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: 'EVENTHUB_UPDATE_MARKERS',
          events: serializedEvents,
          selectedEventId,
        },
        '*'
      );
    }, [serializedEvents, selectedEventId]);

    useEffect(() => {
      const handler = (event: MessageEvent) => {
        if (event.data?.type === 'EVENTHUB_SELECT_PIN') {
          const found = eventsRef.current.find((e) => e.id === event.data.eventId);
          if (found) onSelectEvent(found);
        }
      };
      window.addEventListener('message', handler);
      return () => window.removeEventListener('message', handler);
    }, [onSelectEvent]);

    useImperativeHandle(ref, () => ({
      animateToRegion: (region) => {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'EVENTHUB_PAN_TO',
            latitude: region.latitude,
            longitude: region.longitude,
            zoom: 15,
          },
          '*'
        );
      },
    }));

    return (
      <View style={styles.container}>
        <iframe
          ref={iframeRef}
          title="EventHub Interactive Map"
          srcDoc={srcDoc}
          style={iframeStyle}
        />
      </View>
    );
  }
);

const iframeStyle: React.CSSProperties = {
  border: 'none',
  width: '100%',
  height: '100%',
  display: 'block',
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F3F4F7',
  },
});
