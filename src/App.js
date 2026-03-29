import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routing/AppRoutes";
import Navbar from "./components/Navbar";
import './App.css';
import { AuthProvider } from "./auth-system/AuthContext";

function App() {
  return (
    <AuthProvider>
   <BrowserRouter>
   <Navbar />
   <AppRoutes />
   </BrowserRouter>
   </AuthProvider>
  );
}

export default App;
