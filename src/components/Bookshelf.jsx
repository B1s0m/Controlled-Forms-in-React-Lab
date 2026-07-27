import { useState } from "react";

function bookshelf() {
  const [formData, setFormData] = useState({ title: "", author: "" });
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);
  function handelSumbit(event) {
    event.preventDefault();
    setBooks([...books, formData]);
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handelSumbit}>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <label htmlFor="author">author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
          />

          <button>new data</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        <ul>
          {books.map((one) => (
            <li>
              {" "}
              Author:  {one.author} ||  title: {one.title}{" "}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default bookshelf;
