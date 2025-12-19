"use client"

import { useState, useEffect, createElement } from "react"
import { getCurrencyRates } from "../services/api.js"

const ITEMS_PER_PAGE = 10

export default function CurrencyRates() {
  const [rates, setRates] = useState(null)
  const [baseCurrency, setBaseCurrency] = useState("USD")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    async function fetchRates() {
      try {
        setLoading(true)
        const data = await getCurrencyRates(baseCurrency)
        setRates(data)
        setError(null)
        setCurrentPage(1) // reset page on reload
      } catch (err) {
        setError("Failed to load currency rates. Please try again later.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchRates()
  }, [baseCurrency])

  if (loading) {
    return createElement(
      "div",
      { className: "flex justify-center items-center p-8" },
      createElement("div", {
        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600",
      }),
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

  const allRates =
    rates && rates[baseCurrency.toLowerCase()]
      ? Object.entries(rates[baseCurrency.toLowerCase()])
      : []

  // 🔍 Search filter
  const filteredRates = allRates.filter(([currency]) =>
    currency.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // 📄 Pagination
  const totalPages = Math.ceil(filteredRates.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedRates = filteredRates.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  )

  return createElement(
    "div",
    { className: "bg-white rounded-lg shadow-md overflow-hidden" },

    /* Header */
    createElement(
      "div",
      { className: "px-6 py-4 border-b border-gray-200 bg-gray-50" },
      createElement(
        "div",
        { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" },

        createElement(
          "div",
          null,
          createElement("h2", { className: "text-xl font-semibold text-gray-800" }, "Currency Rates"),
          rates &&
            createElement(
              "p",
              { className: "text-sm text-gray-500 mt-1" },
              `As of ${rates.date}`,
            ),
        ),

        createElement(
          "div",
          { className: "flex gap-3" },

          /* Search */
          createElement("input", {
            type: "text",
            placeholder: "Search currency (e.g. EUR)",
            value: searchTerm,
            onChange: (e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            },
            className:
              "px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500",
          }),

          /* Base currency select */
          createElement(
            "select",
            {
              value: baseCurrency,
              onChange: (e) => setBaseCurrency(e.target.value),
              className:
                "px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500",
            },
            ["USD", "EUR", "MAD", "GBP"].map((c) =>
              createElement("option", { key: c, value: c }, c),
            ),
          ),
        ),
      ),
    ),

    /* Content */
    createElement(
      "div",
      { className: "p-6" },

      paginatedRates.length
        ? createElement(
            "div",
            { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" },
            paginatedRates.map(([currency, rate]) =>
              createElement(
                "div",
                {
                  key: currency,
                  className:
                    "bg-gradient-to-br from-purple-50 to-blue-50 p-4 rounded-lg border hover:shadow-md",
                },
                createElement(
                  "div",
                  { className: "flex justify-between items-center" },
                  createElement(
                    "div",
                    null,
                    createElement(
                      "p",
                      { className: "text-sm font-medium text-gray-500 uppercase" },
                      currency,
                    ),
                    createElement(
                      "p",
                      { className: "text-2xl font-bold text-gray-900 mt-1" },
                      rate.toFixed(4),
                    ),
                  ),
                  createElement("div", { className: "text-3xl" }, "💱"),
                ),
                createElement(
                  "p",
                  { className: "text-xs text-gray-500 mt-2" },
                  `1 ${baseCurrency} = ${rate.toFixed(4)} ${currency.toUpperCase()}`,
                ),
              ),
            ),
          )
        : createElement("p", { className: "text-center text-gray-500" }, "No results found"),

      /* Pagination controls */
      totalPages > 1 &&
        createElement(
          "div",
          { className: "flex justify-center items-center gap-4 mt-8" },

          createElement(
            "button",
            {
              disabled: currentPage === 1,
              onClick: () => setCurrentPage((p) => p - 1),
              className:
                "px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-100",
            },
            "Prev",
          ),

          createElement(
            "span",
            { className: "text-sm text-gray-600" },
            `Page ${currentPage} of ${totalPages}`,
          ),

          createElement(
            "button",
            {
              disabled: currentPage === totalPages,
              onClick: () => setCurrentPage((p) => p + 1),
              className:
                "px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-100",
            },
            "Next",
          ),
        ),
    ),
  )
}
