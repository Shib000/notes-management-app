import NoteItem from './NoteItem';
import EmptyState from './EmptyState';
import './NoteList.css';

function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;
