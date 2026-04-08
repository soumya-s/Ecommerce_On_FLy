import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center"    >
       <h1 className="text-xl font-bold">Bookiee</h1>
        <div className="space-x-4">
          <Link to="/" className="text-xl">Home</Link>
          <Link to="/books" className="text-xl ">Books</Link>
          <Link to="/cart" className="text-xl ">Cart</Link>
                 
        </div>
    </nav>

  );
}