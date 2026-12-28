const dropDown = document.querySelectorAll(".dropdown select"),
formCurrency = document.querySelector(".from select"),
toCurrency = document.querySelector(".to select"),
getBtn = document.querySelector("form button"),
amount = document.querySelector(".amount input"),
exchangeRateText = document.querySelector(".message"),
exchangeIcon = document.querySelector(".dropdown .icon"),
apiKey = "99a0aec004527b1a155623da";

function formatResult(value) {
    const absValue = Math.abs(value);
    if (absValue >= 1e15 || (absValue < 1e-10 && absValue > 0)) {
        return value.toExponential(2);
    }

    // Di bawah 1 pakai angka penting supaya kurs kecil tidak tampil 0
    const options = (absValue >= 1 || absValue === 0)
        ? { maximumFractionDigits: 2 }
        : { maximumSignificantDigits: 4 };

    return value.toLocaleString('id-ID', options);
}

// Menerima format Indonesia (1.000,5) maupun desimal bertitik (1.5)
function parseAmount(text) {
    let cleaned = text.replace(/\s/g, "");
    if (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
        cleaned = cleaned.replace(/\./g, "");
    }
    cleaned = cleaned.replace(",", ".");
    return /^(\d+(\.\d*)?|\.\d+)$/.test(cleaned) ? parseFloat(cleaned) : NaN;
}

for (let i = 0; i < dropDown.length; i++) {
    for (let currency_code in countryList) {
        let selected;
        if (i == 0) {
            selected = currency_code == "USD" ? "selected" : "";
        } else if (i == 1) {
            selected = currency_code == "IDR" ? "selected" : "";
        }

        let countryCode = countryList[currency_code];
        let countryName = countryNames[countryCode] || countryCode;
        let optionTag = `<option value="${currency_code}" ${selected}>${currency_code} - ${countryName}</option>`;
        dropDown[i].insertAdjacentHTML("beforeend", optionTag);
    }

    dropDown[i].addEventListener("change", e => {
        loadFlag(e.target);
        getExchangeRate();
    });
}

function loadFlag(element) {
    let imgTag = element.parentElement.querySelector("img");
    imgTag.src = `https://flagsapi.com/${countryList[element.value]}/flat/64.png`;
}

window.addEventListener("load", () =>{
    loadFlag(formCurrency);
    loadFlag(toCurrency);
    getExchangeRate();
});

getBtn.addEventListener("click", e =>{
    e.preventDefault();
    getExchangeRate();
});

let rotationAngle = 0;

exchangeIcon.addEventListener("click", () => {
    let tempCode = formCurrency.value;
    formCurrency.value = toCurrency.value;
    toCurrency.value = tempCode;
    loadFlag(formCurrency);
    loadFlag(toCurrency);
    getExchangeRate();

    rotationAngle = (rotationAngle === 0) ? 180 : 0;
    exchangeIcon.style.transform = `rotate(${rotationAngle}deg)`;
    exchangeIcon.style.transition = "transform 0.5s ease";    
});

// Kurs disimpan sampai jadwal pembaruan API berikutnya, supaya kuota API hemat
const rateCache = {};
let latestRequest = 0;

async function fetchRates(base) {
    const cached = rateCache[base];
    if (cached && Date.now() < cached.expiresAt) {
        return cached.rates;
    }

    const response = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${base}`);
    const result = await response.json();
    if (result.result !== "success") {
        throw new Error(result["error-type"] || "rate unavailable");
    }

    rateCache[base] = {
        rates: result.conversion_rates,
        expiresAt: result.time_next_update_unix * 1000
    };
    return result.conversion_rates;
}

function getExchangeRate() {
    // Hanya permintaan terakhir yang boleh mengubah tampilan
    const requestId = ++latestRequest;
    let amountVal = parseAmount(amount.value);

    if (amount.value.trim() === "" || amountVal === 0) {
        amount.value = "1";
        amountVal = 1;
    }

    if (Number.isNaN(amountVal)) {
        exchangeRateText.innerHTML = "Jumlah tidak valid";
        return;
    }

    exchangeRateText.innerHTML = '<i class="fa-solid fa-arrows-rotate rotation"></i>';

    const from = formCurrency.value;
    const to = toCurrency.value;

    fetchRates(from).then(rates => {
        if (requestId !== latestRequest) return;

        const exchangeRate = rates[to];
        if (exchangeRate === undefined) {
            throw new Error("rate unavailable");
        }

        const amountText = amountVal.toLocaleString("id-ID", { maximumFractionDigits: 10 });
        exchangeRateText.innerHTML = `${amountText} ${from} = ${formatResult(amountVal * exchangeRate)} ${to}`;
    })
    .catch(error => {
        if (requestId !== latestRequest) return;
        exchangeRateText.innerHTML = "Gagal mengambil kurs, coba lagi nanti";
        console.error('Error fetching exchange rate:', error);
    });
}
