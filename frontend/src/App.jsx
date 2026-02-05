import { Routes, Route}  from "react-router-dom"
import Home from "./pages/Home"
import Create from "./pages/create"
import Edit from "./pages/edit"
import View from "./pages/view"
import Navbar from "./components/nevbar"
import { Toaster } from "react-hot-toast";

function App()  {
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/new" element={<Create />} />
        <Route path="/update/user/:id" element={<Edit />} />
        <Route path="/user/:id" element={<View />} />
      </Routes>
    </div>
    
  );
}

export default App;