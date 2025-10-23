// Currency Converter JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const amountInput = document.getElementById('amount');
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    const convertBtn = document.getElementById('convert-btn');
    const swapBtn = document.getElementById('swap-btn');
    const exchangeRate = document.getElementById('exchange-rate');
    const convertedAmount = document.getElementById('converted-amount');

    // Exchange rates (simulated - in a real application, these would come from an API)
    const exchangeRates = {
        USD: {
            EUR: 0.85,
            GBP: 0.73,
            JPY: 113.50,
            AUD: 1.35,
            CAD: 1.24
        },
        EUR: {
            USD: 1.18,
            GBP: 0.86,
            JPY: 133.50,
            AUD: 1.59,
            CAD: 1.46
        },
        GBP: {
            USD: 1.37,
            EUR: 1.16,
            JPY: 155.23,
            AUD: 1.85,
            CAD: 1.70
        },
        JPY: {
            USD: 0.0088,
            EUR: 0.0075,
            GBP: 0.0064,
            AUD: 0.012,
            CAD: 0.011
        },
        AUD: {
            USD: 0.74,
            EUR: 0.63,
            GBP: 0.54,
            JPY: 83.50,
            CAD: 0.92
        },
        CAD: {
            USD: 0.81,
            EUR: 0.68,
            GBP: 0.59,
            JPY: 90.80,
            AUD: 1.09
        }
    };

    // Function to get exchange rate
    function getExchangeRate(from, to) {
        if (from === to) return 1;
        return exchangeRates[from][to];
    }

    // Function to format currency
    function formatCurrency(amount, currency) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 2
        }).format(amount);
    }

    // Function to convert currency
    function convertCurrency() {
        const amount = parseFloat(amountInput.value);
        const from = fromCurrency.value;
        const to = toCurrency.value;

        if (isNaN(amount)) {
            alert('Please enter a valid amount');
            return;
        }

        const rate = getExchangeRate(from, to);
        const result = amount * rate;

        // Update the display
        exchangeRate.textContent = `${formatCurrency(rate, to)}`;
        convertedAmount.textContent = `${formatCurrency(amount, from)} = ${formatCurrency(result, to)}`;

        // Add animation effect
        convertedAmount.style.animation = 'none';
        convertedAmount.offsetHeight; // Trigger reflow
        convertedAmount.style.animation = 'fadeIn 0.5s';
    }

    // Function to swap currencies
    function swapCurrencies() {
        const temp = fromCurrency.value;
        fromCurrency.value = toCurrency.value;
        toCurrency.value = temp;
        convertCurrency();
    }

    // Event listeners
    convertBtn.addEventListener('click', convertCurrency);
    swapBtn.addEventListener('click', swapCurrencies);
    amountInput.addEventListener('input', convertCurrency);
    fromCurrency.addEventListener('change', convertCurrency);
    toCurrency.addEventListener('change', convertCurrency);

    // Initial conversion
    convertCurrency();
});