import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PostItem from "./pages/PostItem";
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";
import ItemDetails from "./pages/ItemDetails";
import AdminRoute from "./components/AdminRoute";
import Footer from "./components/Footer";

function App() {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/item/:id" 
          element={
            <ProtectedRoute>
              <ItemDetails />
            </ProtectedRoute>
          } 
        />

        <Route path="/login" element={<Login />} />

        <Route 
          path="/post" 
          element={
            <ProtectedRoute>
              <PostItem />
            </ProtectedRoute>
          } 
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

      </Routes>

      <Footer/>

    </BrowserRouter>

  );
}

export default App;