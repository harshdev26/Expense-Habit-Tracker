import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function Expenses() {
  const { expenses, addExpense, deleteExpense } = useContext(AppContext);
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense(formData);
    setFormData({ title: "", amount: "", category: "", description: "", date: "" });
  };

  return (
    <div>
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-blue-50 to-purple-50 shadow-md rounded-xl p-6 mb-8"
      >
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          Add New Expense
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
          <input
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Amount ($)"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category (Food, Travel...)"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Short description..."
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none mt-4"
        ></textarea>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition duration-200"
        >
          ➕ Add Expense
        </button>
      </form>

      {/* Expense List */}
      <div>
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          Recent Expenses
        </h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500 text-center py-4">
            No expenses yet — start adding some!
          </p>
        ) : (
          <div className="space-y-3">
            {expenses.map((expense) => (
              <div
                key={expense._id}
                className="flex justify-between items-center bg-white p-4 shadow-md rounded-lg hover:shadow-lg transition"
              >
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg">
                    {expense.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {expense.category || "General"} •{" "}
                    {new Date(expense.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">${expense.amount}</p>
                  <button
                    onClick={() => deleteExpense(expense._id)}
                    className="text-red-500 hover:text-red-700 text-sm mt-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Expenses;
