import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import Loader from './components/Loader';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API call on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 seconds loader simulation

    return () => clearTimeout(timer);
  }, []);

  const handleAddNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const handleDeleteNote = (noteId) => {
    setNotes(notes.filter(note => note.id !== noteId));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes Management App</h1>
      </header>
      
      <main className="app-main">
        <NoteForm onAddNote={handleAddNote} />
        
        {isLoading ? (
          <Loader />
        ) : (
          <NoteList notes={notes} onDelete={handleDeleteNote} />
        )}
      </main>
    </div>
  );
}

export default App;