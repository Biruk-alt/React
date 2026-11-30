import { Trash2 } from "lucide-react";
import { useState } from "react";

const initialExpenses = [];

export default function App() {
  const [amount, setAmount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [expenses, setExpenses] = useState(initialExpenses);

  function handleAddExpenseSubmit(e) {
    e.preventDefault();

    setTotalSpent((prevTotal) => prevTotal + amount);
  }

  return (
    <div>
      <div>
        <Topper />
      </div>

      <div className="container">
        <MonthlyBudget
          amount={amount}
          totalSpent={totalSpent}
          monthlyBudget={monthlyBudget}
          setMonthlyBudget={setMonthlyBudget}
        />

        <AddExpense
          amount={amount}
          setAmount={setAmount}
          onAddExpense={handleAddExpenseSubmit}
          monthlyBudget={monthlyBudget}
          expenses={expenses}
          setExpenses={setExpenses}
        />

        <ExpenseList expenses={expenses} setExpenses={setExpenses} />
      </div>
    </div>
  );
}

function MonthlyBudget({
  amount,
  totalSpent,
  monthlyBudget,
  setMonthlyBudget,
}) {
  function handleSubmit(e) {
    e.preventDefault();

    setMonthlyBudget(monthlyBudget);
  }

  return (
    <div className="monthly-budget">
      <div>
        <h2>Monthly Budget</h2>

        <form className="budget-form" onSubmit={handleSubmit}>
          <label>Set Budget</label>
          <input
            type="text"
            placeholder="Enter budget"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(Number(e.target.value))}
          />
        </form>
      </div>

      <div>
        <h3>Total Spent</h3>
        <h3>{totalSpent}</h3>
      </div>

      <div>
        <h3>Remaining</h3>
        <h3>
          {monthlyBudget
            ? monthlyBudget > totalSpent
              ? monthlyBudget - totalSpent
              : `Expense over by ${Math.abs(monthlyBudget - totalSpent)} `
            : "Enter monthly budget :)"}
        </h3>
      </div>
    </div>
  );
}

function Topper() {
  return (
    <div className="topper">
      <h1>Expense Tracker</h1>
      <div>november 30</div>
    </div>
  );
}

function AddExpense({
  amount,
  setAmount,
  onAddExpense,
  monthlyBudget,
  expenses,
  setExpenses,
}) {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("food");

  function handleSubmit(e) {
    e.preventDefault();

    if (!description || !amount || !monthlyBudget) return;

    setAmount(amount);

    setDescription("");
    setCategory("food");
    setAmount(0);
    onAddExpense(e);

    const newExpense = {
      id: crypto.randomUUID(),
      description,
      amount,
      category,
    };

    console.log(newExpense);
    setExpenses([...expenses, newExpense]);
  }

  return (
    <div className="add-expense">
      <h3>Add Expense</h3>

      <form className="budget-form" onSubmit={handleSubmit}>
        <label>Description</label>
        <input
          type="text"
          placeholder="e.g cafeteria lunch"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Amount(ETB)</label>
        <input
          type="text"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="airtime">Airtime</option>
          <option value="study">Study</option>
          <option value="other">Other</option>
        </select>

        <button className="add-expense-btn">Add Expense</button>
      </form>
    </div>
  );
}

function ExpenseList({ expenses, setExpenses }) {
  return <Expense expenses={expenses} setExpenses={setExpenses} />;
}

function Expense({ expenses, setExpenses }) {
  const [selectedExpense, setSelectedExpense] = useState(null);

  function handleClick(selectedExpense) {
    setExpenses(expenses.filter((expense) => expense.id != selectedExpense.id));
  }

  return (
    <div className="expense-list">
      {expenses.length > 0
        ? expenses.map((expense) => (
            <li key={expense.id}>
              <div className="expense-item">
                <p>{expense.description}</p>
                <p
                  className={
                    expense.category === "food"
                      ? "category-1"
                      : expense.category === "transport"
                        ? "category-2"
                        : expense.category === "airtime"
                          ? "category-3"
                          : expense.category === "study"
                            ? "category-4"
                            : ""
                  }
                >
                  {expense.category}
                </p>
              </div>
              <div className="expense-amt-and-delete">
                <p>{expense.amount}</p>
                <button onClick={() => handleClick(expense)}>
                  <Trash2 size={20} color="gray" />
                </button>
              </div>
            </li>
          ))
        : "No Expenses Added :("}
    </div>
  );
}
