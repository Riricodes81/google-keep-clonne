import { useState } from "react";

import { PinIcon, CheckIcon, BrushIcon, ImageIcon } from "./Icons.jsx";



function CreateNote({ addNote }) {

  const [expanded, setExpanded] = useState(false);

  const [title, setTitle] = useState("");

  const [body, setBody] = useState("");

  const [pinned, setPinned] = useState(false);



  function closeBox() {

    const t = title.trim();

    const b = body.trim();



    if (t !== "" || b !== "") {

      addNote({ id: Date.now(), title: t, body: b, pinned: pinned });

    }



    setTitle("");

    setBody("");

    setPinned(false);

    setExpanded(false);

  }



  return (

    <div

      className={expanded ? "create-note expanded" : "create-note"}

      id="createNote"

      onPointerDown={() => setExpanded(true)}

    >

      <input

        type="text"

        id="noteTitle"

        className="note-title"

        placeholder="Title"

        value={title}

        onChange={(e) => setTitle(e.target.value)}

        onFocus={() => setExpanded(true)}

      />



      <button

        type="button"

        className={pinned ? "pin-btn active" : "pin-btn"}

        id="createPin"

        title="Pin note"

        aria-label="Pin note"

        aria-pressed={pinned}

        onClick={() => setPinned(!pinned)}

      >

        <PinIcon />

      </button>



      <textarea

        id="noteBody"

        placeholder="Take a note..."

        value={body}

        onChange={(e) => setBody(e.target.value)}

        onFocus={() => setExpanded(true)}

      ></textarea>



      <div className="create-tools">

        <span className="icon"><CheckIcon /></span>

        <span className="icon"><BrushIcon /></span>

        <span className="icon"><ImageIcon /></span>

      </div>



      <div className="create-footer">

        <button id="closeBtn" onClick={closeBox}>Close</button>

      </div>

    </div>

  );

}



export default CreateNote;