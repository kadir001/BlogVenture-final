import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogOverview from "./pages/BlogOverview.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
//import ApiTest from "./pages/ApiTest.jsx";


function App() {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BlogOverview />} />
                <Route path="/blogposts/:id" element={<BlogDetail />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
