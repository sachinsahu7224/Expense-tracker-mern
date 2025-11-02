import API from "../api";

export default function ExpenseList({ expenses, onDelete }) {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      onDelete(id); // notify parent
    } catch (err) {
      alert(`Error deleting expense: ${err.message}`);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="py-2 px-4 border">Title</th>
            <th className="py-2 px-4 border">Amount</th>
            <th className="py-2 px-4 border">Category</th>
            <th className="py-2 px-4 border">Date</th>
            <th className="py-2 px-4 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp._id}>
              <td className="py-2 px-4 border">{exp.title}</td>
              <td className="py-2 px-4 border">₹{exp.amount}</td>
              <td className="py-2 px-4 border">{exp.category}</td>
              <td className="py-2 px-4 border">
                {new Date(exp.date).toLocaleDateString()}
              </td>
              <td className="py-2 px-4 border">
                <button
                  onClick={() => handleDelete(exp._id)}
                  className="bg-red-500 text-white px-2 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {expenses.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No expenses yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
