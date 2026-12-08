import { useState, useEffect, useRef } from "react";

import Navbar from "./components/Navbar.jsx";

import Sidebar from "./components/Sidebar.jsx";

import CreateNote from "./components/CreateNote.jsx";

import Note from "./components/Note.jsx";

import { clearDropMarkers, dropTargetFromPoint, moveNoteInList } from "./dragHelpers.js";



function App() {

  const [notes, setNotes] = useState(() => {

    const saved = JSON.parse(localStorage.getItem("notes")) || [];

    return saved.map((note, index) => ({

      ...note,

      id: note.id || Date.now() + index,

      pinned: note.pinned === true,

    }));

  });

  const [search, setSearch] = useState("");

  const [sidebarHidden, setSidebarHidden] = useState(false);

  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");



  const dragState = useRef(null);



  useEffect(() => {

    localStorage.setItem("notes", JSON.stringify(notes));

  }, [notes]);



  useEffect(() => {

    document.body.classList.toggle("dark", dark);

    localStorage.setItem("theme", dark ? "dark" : "light");

  }, [dark]);



  useEffect(() => {

    document.body.classList.toggle("sidebar-toggled", sidebarHidden);

  }, [sidebarHidden]);



  function addNote(note) {

    setNotes((prev) => [note, ...prev]);

  }



  function togglePin(id) {

    setNotes((prev) =>

      prev.map((note) => (note.id === id ? { ...note, pinned: !note.pinned } : note))

    );

  }



  function deleteNote(id) {

    setNotes((prev) => prev.filter((note) => note.id !== id));

  }



  function startDrag(event, id) {

    if (event.button !== undefined && event.button !== 0) {

      return;

    }

    const card = event.currentTarget.closest(".note");

    event.preventDefault();

    event.currentTarget.setPointerCapture(event.pointerId);



    dragState.current = {

      id: id,

      card: card,

      pointerId: event.pointerId,

      active: false,

      startX: event.clientX,

      startY: event.clientY,

      drop: null,

    };

  }



  useEffect(() => {

    function endDrag() {

      const state = dragState.current;

      if (!state) {

        return;

      }

      state.card.classList.remove("dragging");

      document.body.classList.remove("is-dragging");

      clearDropMarkers();

      dragState.current = null;

    }



    function onPointerMove(event) {

      const state = dragState.current;

      if (!state || event.pointerId !== state.pointerId) {

        return;

      }



      const dx = event.clientX - state.startX;

      const dy = event.clientY - state.startY;



      if (!state.active) {

        if (Math.hypot(dx, dy) < 4) {

          return;

        }

        state.active = true;

        state.card.classList.add("dragging");

        document.body.classList.add("is-dragging");

      }



      event.preventDefault();



      if (event.clientY < 72) {

        window.scrollBy(0, -14);

      } else if (event.clientY > window.innerHeight - 72) {

        window.scrollBy(0, 14);

      }



      clearDropMarkers();

      const drop = dropTargetFromPoint(state, event.clientX, event.clientY);

      state.drop = drop;



      if (!drop) {

        return;

      }

      if (drop.card) {

        drop.card.classList.add(drop.edge);

      } else if (drop.grid) {

        drop.grid.classList.add("drop-grid");

      }

    }



    function onPointerUp(event) {

      const state = dragState.current;

      if (!state || event.pointerId !== state.pointerId) {

        return;

      }

      const drop = state.drop;

      endDrag();



      if (!state.active || !drop) {

        return;

      }



      if (drop.card) {

        setNotes((prev) =>

          moveNoteInList(prev, state.id, drop.card.dataset.id, drop.before, drop.pinned)

        );

      } else if (drop.grid) {

        setNotes((prev) => moveNoteInList(prev, state.id, null, false, drop.pinned));

      }

    }



    function onPointerCancel(event) {

      const state = dragState.current;

      if (!state || event.pointerId !== state.pointerId) {

        return;

      }

      endDrag();

    }



    document.addEventListener("pointermove", onPointerMove);

    document.addEventListener("pointerup", onPointerUp);

    document.addEventListener("pointercancel", onPointerCancel);



    return () => {

      document.removeEventListener("pointermove", onPointerMove);

      document.removeEventListener("pointerup", onPointerUp);

      document.removeEventListener("pointercancel", onPointerCancel);

    };

  }, []);



  const text = search.toLowerCase();

  const visible = notes.filter((note) =>

    (note.title + " " + note.body).toLowerCase().includes(text)

  );

  const pinnedNotes = visible.filter((note) => note.pinned);

  const otherNotes = visible.filter((note) => !note.pinned);



  function renderNote(note) {

    return (

      <Note

        key={note.id}

        note={note}

        togglePin={togglePin}

        deleteNote={deleteNote}

        startDrag={startDrag}

      />

    );

  }



  return (

    <>

      <Navbar

        search={search}

        setSearch={setSearch}

        toggleSidebar={() => setSidebarHidden(!sidebarHidden)}

        dark={dark}

        toggleDark={() => setDark(!dark)}

      />



      <Sidebar closeSidebar={() => setSidebarHidden(false)} />



      <main className="main">

        <CreateNote addNote={addNote} />



        <h4

          className={pinnedNotes.length === 0 ? "section-label is-hidden" : "section-label"}

          id="pinnedLabel"

        >

          PINNED

        </h4>

        <div

          className={pinnedNotes.length === 0 ? "notes-grid is-hidden" : "notes-grid"}

          id="pinnedGrid"

        >

          {pinnedNotes.map(renderNote)}

        </div>



        <h4

          className={

            pinnedNotes.length > 0 && otherNotes.length > 0

              ? "section-label"

              : "section-label is-hidden"

          }

          id="othersLabel"

        >

          OTHERS

        </h4>

        <div className="notes-grid" id="othersGrid">

          {otherNotes.map(renderNote)}

        </div>

      </main>

    </>

  );

}



export default App;


