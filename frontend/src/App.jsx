import Expenses from "./pages/Expenses";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex flex-col items-center py-10">
        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-3xl p-8">
          <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">
            💰 Expense Tracker
          </h1>
          <Expenses />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
