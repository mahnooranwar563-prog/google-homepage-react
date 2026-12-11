
import { useState } from "react";

import Navbar from "./component/Navbar.jsx";
import SearchBar from "./component/SearchBar.jsx";
import SearchButtons from "./component/SearchButtons.jsx";
import Footer from "./component/Footer.jsx";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");

  function handleSearch() {

    if (search.trim() !== "") {

      window.open(
        "https://www.google.com/search?q=" +
        encodeURIComponent(search),
        "_blank"
      );

    }

  }

  function handleLucky() {

    if (search.trim() !== "") {

      window.open(
        "https://www.google.com/search?btnI=1&q=" +
        encodeURIComponent(search),
        "_blank"
      );

    }

  }

  return (

    <div className="app">

      <Navbar />

      <main className="main-content">

        <h1 className="google-logo">

          <span className="blue">G</span>
          <span className="red">o</span>
          <span className="yellow">o</span>
          <span className="blue">g</span>
          <span className="green">l</span>
          <span className="red">e</span>

        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
          onSearch={handleSearch}
        />

        <SearchButtons
          onSearch={handleSearch}
          onLucky={handleLucky}
        />

      </main>

      <Footer />

    </div>

  );

}

export default App;
