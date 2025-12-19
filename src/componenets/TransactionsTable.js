"use client"

import { useState, useEffect, createElement } from "react"
import { getTransactions, getAccounts, transfer } from "../services/api.js"

export default function TransactionsTable() {
  const [transactions, setTransactions] = useState([])
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ sender: "", receiver: "", amount: 0 })
  const [senderSuggestions, setSenderSuggestions] = useState([])
  const [receiverSuggestions, setReceiverSuggestions] = useState([])

  async function fetchTransactions() {
    try {
      setLoading(true)
      const data = await getTransactions()
      setTransactions(data.transactions)
      setError(null)
    } catch (err) {
      setError("Failed to load transactions. Please try again later.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchAccounts() {
    try {
      const data = await getAccounts()
      setAccounts(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchTransactions()
    fetchAccounts()
  }, [])

  const handleTransfer = async (e) => {
    e.preventDefault()
    if (!form.sender || !form.receiver || form.amount <= 0) return
    try {
      await transfer(form.sender, form.receiver, form.amount)
      setForm({ sender: "", receiver: "", amount: 0 })
      setSenderSuggestions([])
      setReceiverSuggestions([])
      fetchTransactions()
    } catch (err) {
      console.error(err)
      alert("Transfer failed. Check console for details.")
    }
  }

  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value })

    // Filter accounts for autocomplete suggestions
    const filtered = accounts.filter(
      (acc) =>
        acc.numero.includes(value) ||
        acc.titulaire.toLowerCase().includes(value.toLowerCase())
    )

    if (field === "sender") setSenderSuggestions(filtered)
    else setReceiverSuggestions(filtered)
  }

  const handleSelectSuggestion = (field, value) => {
    setForm({ ...form, [field]: value })
    if (field === "sender") setSenderSuggestions([])
    else setReceiverSuggestions([])
  }

  if (loading) {
    return createElement(
      "div",
      { className: "flex justify-center items-center p-8" },
      createElement("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" })
    )
  }

  if (error) {
    return createElement(
      "div",
      { className: "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg" },
      createElement("p", { className: "font-medium" }, "Error"),
      createElement("p", { className: "text-sm" }, error)
    )
  }

  return createElement(
    "div",
    { className: "bg-white rounded-lg shadow-md overflow-hidden p-4 space-y-4" },

    // Transfer form with autocomplete
    createElement(
      "form",
      { className: "flex gap-2 flex-wrap items-end relative", onSubmit: handleTransfer },
      createElement("h2", { className: "w-full text-xl font-semibold text-gray-800" }, "New Transfer"),

      // Sender Input
      createElement("div", { className: "relative" },
        createElement("input", {
          type: "text",
          placeholder: "Sender Account",
          value: form.sender,
          onChange: (e) => handleInputChange("sender", e.target.value),
          className: "border px-2 py-1 rounded min-w-[140px]",
          required: true
        }),
        senderSuggestions.length > 0 &&
          createElement(
            "ul",
            { className: "absolute bg-white border mt-1 max-h-40 overflow-auto z-10 w-full" },
            senderSuggestions.map((acc) =>
              createElement(
                "li",
                {
                  key: acc.numero,
                  className: "px-2 py-1 cursor-pointer hover:bg-gray-100",
                  onClick: () => handleSelectSuggestion("sender", acc.numero)
                },
                `${acc.numero} - ${acc.titulaire}`
              )
            )
          )
      ),

      // Receiver Input
      createElement("div", { className: "relative" },
        createElement("input", {
          type: "text",
          placeholder: "Receiver Account",
          value: form.receiver,
          onChange: (e) => handleInputChange("receiver", e.target.value),
          className: "border px-2 py-1 rounded min-w-[140px]",
          required: true
        }),
        receiverSuggestions.length > 0 &&
          createElement(
            "ul",
            { className: "absolute bg-white border mt-1 max-h-40 overflow-auto z-10 w-full" },
            receiverSuggestions.map((acc) =>
              createElement(
                "li",
                {
                  key: acc.numero,
                  className: "px-2 py-1 cursor-pointer hover:bg-gray-100",
                  onClick: () => handleSelectSuggestion("receiver", acc.numero)
                },
                `${acc.numero} - ${acc.titulaire}`
              )
            )
          )
      ),

      createElement("input", {
        type: "number",
        placeholder: "Amount",
        value: form.amount,
        onChange: (e) => setForm({ ...form, amount: parseFloat(e.target.value) }),
        required: true,
        className: "border px-2 py-1 rounded w-32",
      }),
      createElement("button", { type: "submit", className: "bg-blue-500 text-white px-3 py-1 rounded" }, "Transfer")
    ),

    // Transactions table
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
            ["ID", "Amount", "Sender", "Receiver", "Created At"].map((header) =>
              createElement(
                "th",
                {
                  key: header,
                  className:
                    "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                },
                header
              )
            )
          )
        ),
        createElement(
          "tbody",
          { className: "bg-white divide-y divide-gray-200" },
          transactions.length === 0
            ? createElement(
                "tr",
                null,
                createElement(
                  "td",
                  { colSpan: 5, className: "px-6 py-4 text-center text-gray-500" },
                  "No transactions found"
                )
              )
            : transactions.map((t) =>
                createElement(
                  "tr",
                  { key: t.id, className: "hover:bg-gray-50 transition-colors" },
                  createElement("td", { className: "px-6 py-4 text-sm text-gray-900" }, t.id),
                  createElement("td", { className: "px-6 py-4 text-sm font-medium text-gray-900" }, t.amount.toFixed(2)),
                  createElement("td", { className: "px-6 py-4 text-sm text-gray-900" }, t.senderAccount),
                  createElement("td", { className: "px-6 py-4 text-sm text-gray-900" }, t.receiverAccount),
                  createElement("td", { className: "px-6 py-4 text-sm text-gray-500" }, new Date(t.createdAt).toLocaleString())
                )
              )
        )
      )
    )
  )
}
