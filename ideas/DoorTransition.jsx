import React, { useState, useCallback } from 'react';
import './DoorTransition.css';

/**
 * DoorTransition
 *
 * The room is rendered behind the wall from the very first frame — it is
 * never faded, delayed, or swapped in. The door is a solid panel sized to
 * exactly cover a hole in the wall. Opening the door is just a CSS 3D
 * rotation around its hinge (transform-origin: left center); as it rotates
 * away, it stops covering the hole, so the room behind it is revealed at
 * the same rate the door swings open — no separate reveal animation needed.
 *
 * Props:
 *  - roomContent: JSX rendered inside the room layer (always mounted)
 *  - onEnter: called once the door has finished opening (use this to
 *             navigate to a new route with react-router, if you want the
 *             door to double as a page transition)
 *  - doorLabel: aria-label for the door button
 */
export default function DoorTransition({ roomContent, onEnter, doorLabel = 'Open the door' }) {
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => {
    if (open) return;
    setOpen(true);
    // Fires after the door's own transition duration (see --door-duration
    // in DoorTransition.css) so onEnter lines up with the door being fully open.
    window.setTimeout(() => {
      onEnter?.();
    }, 800);
  }, [open, onEnter]);

  const handleClose = useCallback(() => setOpen(false), []);

  return (
    <div className="door-scene">
      {/* Room is always mounted and visible — nothing to fade in */}
      <div className="door-room">{roomContent}</div>

      {/* Wall with a doorway-shaped hole built from flex strips */}
      <div className="door-wall">
        <div className="door-wall-strip" />
        <div className="door-wall-row">
          <div className="door-wall-strip" />
          <div className="door-slot">
            <button
              type="button"
              className={`door-panel${open ? ' is-open' : ''}`}
              onClick={handleOpen}
              aria-label={doorLabel}
              aria-expanded={open}
            >
              <span className="door-knob" />
            </button>
          </div>
          <div className="door-wall-strip" />
        </div>
        <div className="door-wall-strip" />
      </div>

      {open && (
        <button type="button" className="door-reset" onClick={handleClose}>
          Close door
        </button>
      )}
    </div>
  );
}
