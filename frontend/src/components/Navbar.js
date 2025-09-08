import { Link } from "react-router-dom";
 
export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <ul className="flex space-x-6">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/create">Create Account</Link></li>
        <li><Link to="/view">View Account</Link></li>
        <li><Link to="/deposit">Deposit</Link></li>
        <li><Link to="/withdraw">Withdraw</Link></li>
        <li><Link to="/balance">Check Balance</Link></li>
      </ul>
    </nav>
  );
}