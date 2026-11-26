import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Product";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="app-shell">
      <Navbar setSearch={setSearch} />
      <Hero />
      <Products search={search} />
    </div>
  );
}
