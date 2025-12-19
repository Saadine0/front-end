"use client"

import { createElement } from "react"
import AccountsTable from "../src/components/AccountsTable.js"
import TransactionsTable from "../src/components/TransactionsTable.js"
import CurrencyRates from "../src/components/CurrencyRates.js"

export default function Page() {
  return createElement(
    "div",
    { className: "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" },
    createElement(
      "div",
      { className: "container mx-auto px-4 py-8" },
      createElement(
        "header",
        { className: "mb-8" },
        createElement("h1", { className: "text-4xl font-bold text-gray-900 mb-2" }, "Financial Dashboard"),
        createElement(
          "p",
          { className: "text-gray-600" },
          "Monitor accounts, transactions, and currency rates in real-time",
        ),
      ),
      createElement(
        "div",
        { className: "space-y-8" },
        createElement("section", null, createElement(CurrencyRates)),
        createElement("section", null, createElement(AccountsTable)),
        createElement("section", null, createElement(TransactionsTable)),
      ),
      createElement(
        "footer",
        { className: "mt-12 text-center text-gray-500 text-sm" },
        createElement("p", null, "Financial Dashboard © 2025"),
      ),
    ),
  )
}
