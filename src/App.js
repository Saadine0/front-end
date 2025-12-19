import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import React from "react"
import AccountsTable from "/home/saadeddine0000000000000/Downloads/Banking-app-main/react-front/front-banking-app/src/componenets/AccountsTable.js"
import TransactionsTable from "/home/saadeddine0000000000000/Downloads/Banking-app-main/react-front/front-banking-app/src/componenets/CurrencyRates.js"
import CurrencyRates from "/home/saadeddine0000000000000/Downloads/Banking-app-main/react-front/front-banking-app/src/componenets/TransactionsTable.js"





function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">

          {/* Header */}
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-2">
              Financial Dashboard
            </h1>
            <p className="text-slate-600">
              Banking-APP
            </p>
          </header>

          {/* Navigation */}
          <nav className="flex justify-center gap-6 mb-10">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600"
                  : "text-slate-600 hover:text-blue-500"
              }
            >
              Accounts
            </NavLink>

            <NavLink
              to="/transactions"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600"
                  : "text-slate-600 hover:text-blue-500"
              }
            >
              Transactions
            </NavLink>

            <NavLink
              to="/rates"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600"
                  : "text-slate-600 hover:text-blue-500"
              }
            >
              Currency Rates
            </NavLink>
          </nav>

          {/* Routes */}
          <Routes>
            {/* Accounts appears FIRST (default route) */}
            <Route path="/" element={<AccountsTable />} />

            <Route path="/transactions" element={<CurrencyRates />} />
            <Route path="/rates" element={<TransactionsTable />} />
          </Routes>

          {/* Footer */}
          <footer className="mt-12 text-center text-slate-500 text-sm">
            <p>© 2025 Banking App EL HIMEUR SAADEDDINE, FARROUJJ NERMINE</p>
          </footer>

        </div>
      </div>
    </Router>
  );
}

export default App;
