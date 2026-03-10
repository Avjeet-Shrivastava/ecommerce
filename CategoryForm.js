import { useState, useEffect } from "react";

function CategoryForm({ editCategory }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

 
  useEffect(() => {
    if (editCategory) {
      setName(editCategory.category_name || "");
      setDescription(editCategory.description || "");
    }
  }, [editCategory]);

  const submit = (e) => {
    e.preventDefault();

    // CREATE or UPDATE
    fetch("http://localhost:5000/categories", {
      method: "POST", 
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        category_name: name,
        description: description
      })
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        setDescription("");
        window.location.reload(); 
      })
      .catch((err) => console.error("Category save error:", err));
  };

  return (
    <div className="card p-3 mb-4">
      <h5>{editCategory ? "Update Category" : "Create Category"}</h5>

      <form onSubmit={submit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          {editCategory ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
}

export default CategoryForm;
