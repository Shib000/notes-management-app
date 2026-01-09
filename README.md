# Notes Management App

A clean and intuitive React-based notes management application that allows users to create, view, and delete notes. Built with React and Vite, this app demonstrates solid component architecture, proper state management, and thoughtful UX with comprehensive error and state handling.

## Project Overview

This is a single-page application for managing personal notes. Users can add notes with a required title and optional description, view all their notes in a clean list format, and delete notes they no longer need. The application includes a simulated loading state, empty state messaging, and inline form validation to provide a polished user experience.

## How to Run

### Prerequisites
- Node.js version 18.x or higher (tested with v22.12.0)
- npm (comes with Node.js)

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd notes-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Start Development Server

Run the following command to start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Build for Production

To create a production build:

```bash
npm run build
```

## Component Breakdown

The application is structured into logical, reusable components following React best practices:

### App.jsx
The root component that manages the application's state and orchestrates all child components. It handles:
- Notes state management (storing all notes in an array)
- Loading state management (simulates an API call on initial load)
- Coordinating between NoteForm and NoteList components

### NoteForm
Handles the creation of new notes with form validation:
- Contains input fields for Title (required) and Description (optional)
- Validates that the title is not empty before submission
- Displays inline error messages when validation fails
- Disables the submit button when the title field is empty
- Clears the form after successful submission

### NoteList
Renders the list of all notes or displays the empty state:
- Maps through the notes array and renders each note using NoteItem
- Conditionally renders EmptyState component when no notes exist
- Acts as a container component that manages the list layout

### NoteItem
Displays individual note cards:
- Shows the note's title and description (or a placeholder if description is missing)
- Includes a delete button for removing the note
- Receives a delete handler as a prop from the parent

### Loader
A reusable loading indicator component:
- Displays a spinning animation with a "Loading notes..." message
- Used during the initial load simulation (1.5 seconds)

### EmptyState
Displays a friendly message when no notes exist:
- Shows "No notes available. Add your first note." message
- Provides visual feedback that the list is intentionally empty

## State Explanation

### State Location
All state lives in the `App.jsx` component, which acts as the lowest common ancestor for all components that need access to the notes data. This approach follows React's principle of "lifting state up" and avoids prop drilling.

### State Structure

1. **`notes` state** (useState):
   - Type: Array of note objects
   - Each note object contains: `{ id: number, title: string, description: string }`
   - Location: App.jsx
   - Purpose: Stores all created notes

2. **`isLoading` state** (useState):
   - Type: Boolean
   - Location: App.jsx
   - Purpose: Controls the display of the loader component during initial load simulation

3. **Local form state** (useState in NoteForm):
   - `title`, `description`, `error` states
   - Location: NoteForm.jsx
   - Purpose: Manages form inputs and validation state locally

### Data Flow

1. **Adding a Note**:
   - User types in NoteForm → NoteForm's local state updates
   - User submits form → NoteForm validates input
   - On success → NoteForm calls `onAddNote(newNote)` prop function
   - App.jsx receives the new note → Updates `notes` state with `setNotes([...notes, newNote])`
   - React re-renders → NoteList receives updated notes array → UI updates

2. **Deleting a Note**:
   - User clicks delete button in NoteItem → Calls `onDelete(note.id)` prop function
   - App.jsx receives the note ID → Filters out the note: `setNotes(notes.filter(note => note.id !== noteId))`
   - React re-renders → NoteList receives updated notes array → UI updates (or EmptyState shows if array is empty)

3. **Loading State**:
   - On mount → App.jsx useEffect sets `isLoading` to `true`
   - Loader component displays
   - After 1.5 seconds → setTimeout sets `isLoading` to `false`
   - React re-renders → Loader disappears, NoteList (or EmptyState) displays

## Assumptions/Limitations

### Assumptions Made

1. **Note ID Generation**: Using `Date.now()` for generating unique IDs. This assumes notes won't be created at the exact same millisecond (highly unlikely in a single-user scenario).

2. **Loading Simulation**: The 1.5-second loading delay simulates a real API call. In a production app, this would be replaced with actual API calls.

3. **No Data Persistence**: Notes are stored only in React state, meaning they will be lost on page refresh. This is by design per the requirements (no backend required).

4. **Form Validation**: Only client-side validation is implemented. The title field is validated to be non-empty (after trimming whitespace).

5. **Styling Approach**: Using CSS modules (component-specific CSS files) for styling. No external CSS frameworks were used per requirements.

### Limitations

1. **No Data Persistence**: Notes are lost when the page is refreshed since all data is stored in React state only.

2. **Single User**: The app is designed for a single user session with no authentication or user management.

3. **No Edit Functionality**: Notes can only be created and deleted, not edited. This was not part of the core requirements.

4. **No Search/Filter**: Large lists of notes cannot be searched or filtered.

5. **No Categories/Tags**: Notes cannot be organized into categories or tagged.

6. **No Character Limits**: There are no enforced character limits on title or description fields, though browser defaults may apply.

7. **Accessibility**: Basic accessibility features are implemented (aria-labels on buttons), but a full accessibility audit would be needed for production use.

### Technical Choices

- **Vite over CRA**: Chose Vite for faster development experience and better performance.
- **Component-level CSS**: Each component has its own CSS file for better organization and maintainability.
- **Simple State Management**: Using only useState and useEffect hooks as required, avoiding Context API or Redux for this simple use case.
- **Functional Components**: All components use modern React functional components with hooks.

## Technical Stack

- **React**: ^19.2.0
- **Vite**: ^7.2.4 (Build tool and dev server)
- **JavaScript**: ES6+ (no TypeScript)
- **CSS**: Vanilla CSS with component-scoped styles

## Project Structure

```
notes-app/
├── src/
│   ├── components/
│   │   ├── NoteForm.jsx
│   │   ├── NoteForm.css
│   │   ├── NoteList.jsx
│   │   ├── NoteList.css
│   │   ├── NoteItem.jsx
│   │   ├── NoteItem.css
│   │   ├── Loader.jsx
│   │   ├── Loader.css
│   │   ├── EmptyState.jsx
│   │   └── EmptyState.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
└── README.md
```

## Features

✅ Add notes with title (required) and description (optional)
✅ View all notes in a clean list format
✅ Delete individual notes
✅ Loading state on initial load (1.5 second simulation)
✅ Empty state message when no notes exist
✅ Form validation with inline error messages
✅ Disabled submit button when title is empty
✅ Form clears after successful submission
✅ Responsive design with clean UI

## Future Enhancements (Out of Scope)

- Edit existing notes
- Search and filter functionality
- Categories or tags
- Data persistence (localStorage or backend)
- Drag and drop to reorder notes
- Rich text editing for descriptions
- Note export/import functionality