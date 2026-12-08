import { MenuIcon, SearchIcon } from "./Icons.jsx";



function Navbar({ search, setSearch, toggleSidebar, dark, toggleDark }) {

  return (

    <header className="navbar">

      <div className="nav-left">

        <button className="icon-btn" id="menuBtn" onClick={toggleSidebar}>

          <MenuIcon />

        </button>



        <span className="logo-icon">

          <img

            src="https://www.gstatic.com/images/branding/productlogos/keep_2026/v2/web-48dp/logo_keep_2026_color_1x_web_48dp.png"

            alt=""

            style={{ width: "40px", height: "40px" }}

          />

        </span>



        <span className="logo-text">Keep</span>

      </div>



      <div className="search-bar">

        <span className="icon">

          <SearchIcon />

        </span>

        <input

          type="text"

          id="searchInput"

          placeholder="Search"

          value={search}

          onChange={(e) => setSearch(e.target.value)}

        />

      </div>



      <div className="nav-right">

        <button className="icon-btn">

          <img src="/resources/refresh-ccw-svgrepo-com (1).svg" alt="refresh" className="icon" />

        </button>

        <button className="icon-btn">

          <img src="/resources/list-svgrepo-com.svg" alt="List View Icon" className="icon" />

        </button>

        <button className="icon-btn">

          <img src="/resources/setting-5-svgrepo-com.svg" alt="Settings Icon" className="icon" />

        </button>

        <button className="icon-btn">

          <img src="/resources/dots-9-svgrepo-com.svg" alt="Apps Icon" className="icon" />

        </button>



        <button

          className="icon-btn"

          id="themeBtn"

          type="button"

          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}

          onClick={toggleDark}

        >

          {dark ? "☀️" : "🌙"}

        </button>



        <img className="profile-pic" src="/resources/rrrr.jpg" alt="Profile" />

      </div>

    </header>

  );

}



export default Navbar;


