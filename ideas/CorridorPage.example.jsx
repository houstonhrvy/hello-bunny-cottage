// Example: using DoorTransition as a page transition in a MERN app.
// Assumes react-router-dom v6+ and that your backend routes (Express/MongoDB)
// stay untouched — this only affects the React frontend's navigation.

import React from 'react';
import { useNavigate } from 'react-router-dom';
import DoorTransition from './DoorTransition';

// Whatever you'd normally fetch/render for the "room" — a preview of the
// gallery page, a project list pulled from your Express API, etc.
function GalleryPreview() {
  return (
    <div style={{ textAlign: 'center', color: '#f4f1ea' }}>
      <h2 style={{ margin: 0 }}>Gallery</h2>
      <p style={{ opacity: 0.7 }}>A preview of what's through the door</p>
    </div>
  );
}

export default function CorridorPage() {
  const navigate = useNavigate();

  return (
    <DoorTransition
      roomContent={<GalleryPreview />}
      doorLabel="Enter the gallery"
      onEnter={() => {
        // Fires once the door has finished swinging open.
        // Navigate to the real route now — the door already showed the
        // destination behind it, so the route change feels seamless
        // instead of a hard cut.
        navigate('/gallery');
      }}
    />
  );
}

// If you have several doors on one corridor page (Gallery / Studio /
// Contact / About, like itomdev.com's layout), render one DoorTransition
// per door and give each its own roomContent + onEnter target route.
