function CategoryList({ categories, onEdit, onDelete, onActivate }) {
  return (
    <div className="card p-3">
      <h5>Category Dashboard</h5>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No categories available
              </td>
            </tr>
          ) : (
            categories.map((cat) => (
              <tr key={cat.category_id}>
                <td>{cat.category_name}</td>
                <td>{cat.description}</td>
                <td>
                  <span
                    className={`badge ${
                      cat.status ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {cat.status ? "ACTIVE" : "INACTIVE"}
                  </span>
                </td>

                <td>
                  {cat.status ? (
                    <>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => onEdit(cat)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(cat.category_id)}
                      >
                        Deactivate
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => onActivate(cat.category_id)}
                    >
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryList;
