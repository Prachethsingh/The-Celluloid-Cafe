import React from 'react';

// Demo-mode stand-ins for backend-only screens. Aliased in only when
// VITE_DEMO_MODE=true so the demo bundle ships none of that code.
export function SourcesModalStub({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-container glass-panel animate-modal" role="dialog" aria-modal="true"
        aria-labelledby="demo-sources-heading" onClick={event => event.stopPropagation()}>
        <h2 id="demo-sources-heading">Open films only in this demo</h2>
        <p>
          This live demo plays public-domain films streamed from Internet Archive.
          Look for the OPEN FILM sticker in the collection — those titles play in full.
          Everything else is catalog browsing with an honest source-unavailable state.
        </p>
        <button className="btn-primary" onClick={onClose}>Back to the collection</button>
      </div>
    </div>
  );
}

export function AdminStub() {
  return (
    <div className="workspace-panel">
      <h2>Admin is disabled in the demo</h2>
      <p>The live demo runs entirely in your browser with sample catalog data and open-film playback. There is no backend to administer here.</p>
    </div>
  );
}

export default SourcesModalStub;
