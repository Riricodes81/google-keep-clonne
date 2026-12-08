import { NotesIcon, RemindersIcon, EditIcon, ArchiveIcon, TrashIcon } from "./Icons.jsx";



function Sidebar({ closeSidebar }) {

  return (

    <>

      <div className="sidebar-backdrop" id="sidebarBackdrop" onClick={closeSidebar}></div>



      <aside className="sidebar">

        <a href="#" className="side-item active">

          <span className="icon"><NotesIcon /></span>Notes

        </a>

        <a href="#" className="side-item">

          <span className="icon"><RemindersIcon /></span>Reminders

        </a>

        <a href="#" className="side-item">

          <span className="icon"><EditIcon /></span>Edit labels

        </a>

        <a href="#" className="side-item">

          <span className="icon"><ArchiveIcon /></span>Archive

        </a>

        <a href="#" className="side-item">

          <span className="icon"><TrashIcon /></span>Trash

        </a>



        <p className="side-footer">Open-source licenses</p>

      </aside>

    </>

  );

}



export default Sidebar;


