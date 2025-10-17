import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./component/Dashboard";
import Upload from "./component/Upload";

function App() {
  const [robotData, setRobotData] = useState([]);

  return (
    <BrowserRouter>
      <nav className="bg-blue-600 text-white p-4 flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/upload">Upload CSV</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard data={robotData} />} />
        <Route path="/upload" element={<Upload onUpload={setRobotData} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;