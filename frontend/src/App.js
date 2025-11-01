import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ArticleDetail from "./pages/ArticleDetail";
import Practice from "./pages/Practice";
import Tutorials from "./pages/Tutorials";
import Courses from "./pages/Courses";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Auth Routes - No Header/Footer */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* Admin Routes - No CategoryNav */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          {/* Main Routes - With Header, CategoryNav, Footer */}
          <Route path="/*" element={
            <>
              <Header />
              <CategoryNav />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/article/:slug" element={<ArticleDetail />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/tutorials" element={<Tutorials />} />
                <Route path="/courses" element={<Courses />} />
              </Routes>
              <Footer />
            </>
          } />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
