function Dashboard({ categories }) {
  const total = categories.length;

  // ✅ boolean ke hisaab se count
  const active = categories.filter(cat => cat.status === true).length;
  const inactive = categories.filter(cat => cat.status === false).length;

  return (
    <div className="row mb-4">
      <div className="col-md-4">
        <div className="card p-3 text-center shadow">
          <h5>Total Categories</h5>
          <h2>{total}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3 text-center shadow">
          <h5 className="text-success">Active Categories</h5>
          <h2 className="text-success">{active}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3 text-center shadow">
          <h5 className="text-danger">Inactive Categories</h5>
          <h2 className="text-danger">{inactive}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
