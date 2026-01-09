import { useState } from 'react';
import './NoteForm.css';

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    
    // Clear error when title becomes valid
    if (newTitle.trim() !== '') {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate title
    if (title.trim() === '') {
      setError('Title cannot be empty');
      return;
    }

    // Create new note
    const newNote = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };

    // Add note to parent
    onAddNote(newNote);

    // Clear form
    setTitle('');
    setDescription('');
    setError('');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Enter note title"
          className={error ? 'input-error' : ''}
        />
        {error && <span className="error-message">{error}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter note description (optional)"
          rows={4}
        />
      </div>

      <button 
        type="submit" 
        className="submit-button"
        disabled={title.trim() === ''}
      >
        Submit
      </button>
    </form>
  );
}

export default NoteForm;
