import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import CategoryForm from "./components/CategoryForm";
import CategoryList from "./components/CategoryList";

function App() {
  const [categories, setCategories] = useState([]);
  const [editCategory, setEditCategory] = useState(null);

  // FETCH categories from backend
  useEffect(() => {
  fetch("http://localhost:5000/categories")
    .then(res => res.json())
    .then(data => {
      const normalized = data.map(cat => ({
        ...cat,
        status: Boolean(cat.status)   // 👈 FIX
      }));
      setCategories(normalized);
    })
    .catch(err => console.error(err));
}, []);



  const saveCategory = (category) => {
    if (category.category_id) {
      setCategories(
        categories.map(c =>
          c.category_id === category.category_id ? category : c
        )
      );
    } else {
      const newCategory = {
        ...category,
        category_id: Date.now(),
        status: true
      };
      setCategories([...categories, newCategory]);
    }
    setEditCategory(null);
  };

  // DEACTIVATE
  const deleteCategory = (id) => {
    if (window.confirm("Deactivate this category?")) {
      setCategories(
        categories.map(c =>
          c.category_id === id ? { ...c, status: false } : c
        )
      );
    }
  };

  // ACTIVATE
  const activateCategory = (id) => {
    setCategories(
      categories.map(c =>
        c.category_id === id ? { ...c, status: true } : c
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Dashboard categories={categories} />
        <CategoryForm
          saveCategory={saveCategory}
          editCategory={editCategory}
        />
        <CategoryList
          categories={categories}
          onEdit={setEditCategory}
          onDelete={deleteCategory}
          onActivate={activateCategory}
        />
      </div>
    </>
  );
}

export default App;
