import './NoteItem.css';

function NoteItem({ note, onDelete }) {
  return (
    <div className="note-item">
      <div className="note-content">
        <h3 className="note-title">Title: {note.title}</h3>
        <p className="note-description">Description: {note.description || 'No description'}</p>
      </div>
      <button 
        className="delete-button" 
        onClick={() => onDelete(note.id)}
        aria-label="Delete note"
      >
        Delete
      </button>
    </div>
  );
}

export default NoteItem;
