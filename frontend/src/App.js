// import "./App.css";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import CreateAccount from "./pages/CreateAccount";
// import ViewAccount from "./pages/ViewAccount";
// import Deposit from "./pages/Deposit";
// import Withdraw from "./pages/Withdraw";
// import Balance from "./pages/Balance";
 
// export default function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<h1 className="text-center mt-10 text-2xl">Welcome to Banking API</h1>} />
//         <Route path="/create" element={<CreateAccount />} />
//         <Route path="/view" element={<ViewAccount />} />
//         <Route path="/deposit" element={<Deposit />} />
//         <Route path="/withdraw" element={<Withdraw />} />
//         <Route path="/balance" element={<Balance />} />
//       </Routes>
//     </Router>
//   );
// }
 
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CreateAccount from "./pages/CreateAccount";
import ViewAccount from "./pages/ViewAccount";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Balance from "./pages/Balance";
import Register from "./pages/Register";
import Login from "./pages/Login";
 
function App() {
  return (
    <Router>
      <nav>
        <Link to="/register">Register</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/create">Create Account</Link> |{" "}
        <Link to="/view">View Account</Link> |{" "}
        <Link to="/deposit">Deposit</Link> |{" "}
        <Link to="/withdraw">Withdraw</Link> |{" "}
        <Link to="/balance">Balance</Link>
      </nav>
 
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreateAccount />} />
        <Route path="/view" element={<ViewAccount />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/balance" element={<Balance />} />
      </Routes>
    </Router>
  );
}
 
export default App;
 