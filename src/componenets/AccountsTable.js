"use client"

import { useState, useEffect, createElement } from "react"
import { getAccounts, addAccount, deleteAccount } from "../services/api.js"

export default function AccountsTable() {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newAccount, setNewAccount] = useState({ numero: "", titulaire: "", solde: 0, devise: "MAD" })

  // Fetch accounts
  async function fetchAccounts() {
    try {
      setLoading(true)
      const data = await getAccounts()
      setAccounts(data)
      setError(null)
    } catch (err) {
      setError("Failed to load accounts. Please try again later.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAccounts()
  }, [])

  // Handle account creation
  async function handleAddAccount(event) {
    event.preventDefault()
    try {
      await addAccount(newAccount)
      setNewAccount({ numero: "", titulaire: "", solde: 0, devise: "MAD" })
      fetchAccounts()
    } catch (err) {
      console.error(err)
    }
  }

  // Handle account deletion with confirmation
  const handleDelete = async (numero) => {
    if (!window.confirm(`Are you sure you want to delete account ${numero}?`)) return
    try {
      await deleteAccount(numero)
      setAccounts(accounts.filter(acc => acc.numero !== numero))
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) {
    return createElement(
      "div",
      { className: "flex justify-center items-center p-8" },
      createElement("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" }),
    )
  }

  if (error) {
    return createElement(
      "div",
      { className: "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg" },
      createElement("p", { className: "font-medium" }, "Error"),
      createElement("p", { className: "text-sm" }, error),
    )
  }

  return createElement(
    "div",
    { className: "bg-white rounded-lg shadow-md overflow-hidden p-4" },

    // Add Account Form - Horizontal Layout
    createElement(
      "form",
      { className: "mb-4 flex flex-wrap items-end gap-2", onSubmit: handleAddAccount },
      createElement("h2", { className: "w-full text-xl font-semibold text-gray-800 mb-2" }, "Add Account"),
      createElement("input", {
        type: "text",
        placeholder: "Account Number",
        value: newAccount.numero,
        onChange: (e) => setNewAccount({ ...newAccount, numero: e.target.value }),
        className: "border px-2 py-1 rounded flex-1 min-w-[120px]",
        required: true,
      }),
      createElement("input", {
        type: "text",
        placeholder: "Holder Name",
        value: newAccount.titulaire,
        onChange: (e) => setNewAccount({ ...newAccount, titulaire: e.target.value }),
        className: "border px-2 py-1 rounded flex-1 min-w-[120px]",
        required: true,
      }),
      createElement("input", {
        type: "number",
        placeholder: "Initial Balance",
        value: newAccount.solde,
        onChange: (e) => setNewAccount({ ...newAccount, solde: parseFloat(e.target.value) }),
        className: "border px-2 py-1 rounded w-[100px]",
        required: true,
      }),
      createElement("select", {
        value: newAccount.devise,
        onChange: (e) => setNewAccount({ ...newAccount, devise: e.target.value }),
        className: "border px-2 py-1 rounded w-[80px]",
      },
        createElement("option", { value: "MAD" }, "MAD"),
        createElement("option", { value: "USD" }, "USD"),
        createElement("option", { value: "EUR" }, "EUR"),
      ),
      createElement("button", { type: "submit", className: "bg-green-500 text-white px-3 py-1 rounded" }, "Add Account")
    ),

    // Accounts Table
    createElement(
      "div",
      { className: "overflow-x-auto" },
      createElement(
        "table",
        { className: "min-w-full divide-y divide-gray-200" },
        createElement(
          "thead",
          { className: "bg-gray-50" },
          createElement(
            "tr",
            null,
            ["ID", "Account Number", "Holder", "Balance", "Currency", "Created At", "Actions"].map((header) =>
              createElement(
                "th",
                {
                  key: header,
                  className:
                    "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                },
                header,
              ),
            ),
          ),
        ),
        createElement(
          "tbody",
          { className: "bg-white divide-y divide-gray-200" },
          accounts.length === 0
            ? createElement(
                "tr",
                null,
                createElement(
                  "td",
                  { colSpan: "7", className: "px-6 py-4 text-center text-gray-500" },
                  "No accounts found",
                ),
              )
            : accounts.map((account) =>
                createElement(
                  "tr",
                  { key: account.id, className: "hover:bg-gray-50 transition-colors" },
                  createElement("td", { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-900" }, account.id),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" },
                    account.numero,
                  ),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-900" },
                    account.titulaire,
                  ),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-900" },
                    account.solde.toFixed(2),
                  ),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" },
                    account.devise,
                  ),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" },
                    new Date(account.createdAt).toLocaleString(),
                  ),
                  createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap text-sm" },
                    createElement(
                      "button",
                      {
                        className: "bg-red-500 text-white px-3 py-1 rounded",
                        onClick: () => handleDelete(account.numero),
                      },
                      "Delete",
                    ),
                  ),
                ),
              ),
        ),
      ),
    ),
  )
}
