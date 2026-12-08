import { PinIcon, DragIcon } from "./Icons.jsx";



function Note({ note, togglePin, deleteNote, startDrag }) {

  const pinLabel = note.pinned ? "Unpin note" : "Pin note";



  return (

    <article className="note" data-id={note.id}>

      <button

        type="button"

        className={note.pinned ? "pin-btn active" : "pin-btn"}

        title={pinLabel}

        aria-label={pinLabel}

        aria-pressed={note.pinned}

        onClick={() => togglePin(note.id)}

      >

        <PinIcon />

      </button>



      {note.title !== "" && <h3>{note.title}</h3>}

      <p>{note.body}</p>



      <button

        type="button"

        className="drag-handle"

        title="Drag to reorder"

        aria-label="Drag to reorder"

        onPointerDown={(e) => startDrag(e, note.id)}

      >

        <DragIcon />

      </button>



      <button

        type="button"

        className="delete-btn"

        title="Delete note"

        aria-label="Delete note"

        onClick={() => deleteNote(note.id)}

      >

        Delete

      </button>

    </article>

  );

}



export default Note;


