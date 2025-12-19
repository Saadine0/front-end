const API_BASE_URL = "http://localhost:8888"

/**
 * Generic API fetch function with error handling
 */
async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    // If DELETE request, no JSON expected
    if (response.status === 204) return null

    return await response.json()
  } catch (error) {
    console.error("API fetch error:", error)
    throw error
  }
}

/**
 * Fetch all transactions with pagination
 */
export async function getTransactions() {
  const data = await fetchAPI("/transaction-service/transactions")
  return {
    transactions: data._embedded?.transactions || [],
    page: data.page || null,
  }
}

export async function transfer(sender, receiver, amount) {
  return await fetchAPI(
    `/transaction-service/transactions/transfer?sender=${sender}&receiver=${receiver}&amount=${amount}`,
    { method: "POST" }
  )
}

/**
 * Fetch all accounts
 */
export async function getAccounts() {
  const data = await fetchAPI("/compte-service/accounts")
  return data._embedded?.accounts || []
}

/**
 * Add a new account
 */
export async function addAccount(account) {
  return await fetchAPI("/compte-service/accounts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(account),
  })
}

/**
 * Delete an account by numero
 */
export async function deleteAccount(numero) {
  return await fetchAPI(`/compte-service/api/accounts/${numero}`, {
    method: "DELETE",
  })
}



/**
 * Fetch currency rates for a given base currency
 */
export async function getCurrencyRates(baseCurrency = "USD") {
  return await fetchAPI(`/reporting-service/reporting/rates?base=${baseCurrency}`)
}
