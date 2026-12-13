import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogOverview from "./pages/BlogOverview/BlogOverview.jsx";
import BlogDetail from "./pages/BlogDetail/BlogDetail.jsx";
//import ApiTest from "./pages/ApiTest.jsx";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <>
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={<BlogOverview />} />
                <Route path="/blogposts/:id" element={<BlogDetail />} />
            </Routes>
            <a href="#">Home ↑</a>
            <Footer />
        </BrowserRouter>
    </>
  )
}

export default App
