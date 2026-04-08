import { useEffect, useState } from "react";
import axios from "axios";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://13.233.207.114:3000/books/getBooks")
      .then(res => setBooks(res.data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {books.map(book => (
        <div key={book._id} className="border p-4">
          <img src={book.image} alt="" />
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>₹{book.price}</p>
        </div>
      ))}
    </div>
  );
}