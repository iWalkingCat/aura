// Доступ к элементам
const degenUsdOutput = document.getElementById('degenUsdOutput');
const diamondUsdOutput = document.getElementById('diamondUsdOutput');
const platinumUsdOutput = document.getElementById('platinumUsdOutput');
const goldUsdOutput = document.getElementById('goldUsdOutput');
const silverUsdOutput = document.getElementById('silverUsdOutput');
const bronzeUsdOutput = document.getElementById('bronzeUsdOutput');
const ironUsdOutput = document.getElementById('ironUsdOutput');
const noneUsdOutput = document.getElementById('noneUsdOutput');
const degenAlphOutput = document.getElementById('degenAlphOutput');
const diamondAlphOutput = document.getElementById('diamondAlphOutput');
const platinumAlphOutput = document.getElementById('platinumAlphOutput');
const goldAlphOutput = document.getElementById('goldAlphOutput');
const silverAlphOutput = document.getElementById('silverAlphOutput');
const bronzeAlphOutput = document.getElementById('bronzeAlphOutput');
const ironAlphOutput = document.getElementById('ironAlphOutput');
const noneAlphOutput = document.getElementById('noneAlphOutput');
// Переменная для цены ALPH
let alphPrice = 0;
let auraPrice = 0;
// Доступ к элементу с ценой ALPH
const alphPriceOutput = document.getElementById('alphPriceOutput');
const auraPriceOutput = document.getElementById('auraPriceOutput');
// Загрузка цены ALPH
async function fetchAlephiumPrice() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=alephium&vs_currencies=usd');
        const data = await response.json();
        // Получаем цену в USD
        const price = data.alephium.usd;
        // Добавляем в переменную с ценой для рассчета
        alphPrice = data.alephium.usd;
        // Обновляем элемент на странице
        alphPriceOutput.textContent = `${price.toFixed(4)}$`;
    }
    catch (error) {
        console.error('Ошибка при получении цены Alephium:', error);
        alphPriceOutput.textContent = `Error`;
    }
}
fetchAlephiumPrice(); // Вызываем функцию при загрузке страницы
setInterval(fetchAlephiumPrice, 120000); // Обновляем цену каждые 60 секунд (опционально)
// Загрузка цены AURA
async function fetchAuraPrice() {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=aura-4&vs_currencies=usd');
        const data = await response.json();
        // Получаем цену в USD
        const price = data["aura-4"].usd;
        // Добавляем в переменную с ценой для рассчета
        auraPrice = data["aura-4"].usd;
        // Обновляем элемент на странице
        auraPriceOutput.textContent = `${price.toFixed(4)}$`;
    }
    catch (error) {
        console.error('Ошибка при получении цены Aura:', error);
        auraPriceOutput.textContent = `Error`;
    }
}
fetchAuraPrice(); // Вызываем функцию при загрузке страницы
setInterval(fetchAuraPrice, 120000); // Обновляем цену каждые 60 секунд (опционально)
function calcPrice() {
    let degenUsd = 1000000 * auraPrice;
    let degenAlph = degenUsd / alphPrice;
    degenUsdOutput.textContent = `$${degenUsd.toFixed(0)}`;
    degenAlphOutput.textContent = `${degenAlph.toFixed(0)} ℵ`;
    let diamondUsd = 833333 * auraPrice;
    let diamondAlph = diamondUsd / alphPrice;
    diamondUsdOutput.textContent = `$${diamondUsd.toFixed(0)}`;
    diamondAlphOutput.textContent = `${diamondAlph.toFixed(0)} ℵ`;
    let platinumUsd = 666667 * auraPrice;
    let platinumAlph = platinumUsd / alphPrice;
    platinumUsdOutput.textContent = `$${platinumUsd.toFixed(0)}`;
    platinumAlphOutput.textContent = `${platinumAlph.toFixed(0)} ℵ`;
    let goldUsd = 500000 * auraPrice;
    let goldAlph = goldUsd / alphPrice;
    goldUsdOutput.textContent = `$${goldUsd.toFixed(0)}`;
    goldAlphOutput.textContent = `${goldAlph.toFixed(0)} ℵ`;
    let silverUsd = 333333 * auraPrice;
    let silverAlph = silverUsd / alphPrice;
    silverUsdOutput.textContent = `$${silverUsd.toFixed(0)}`;
    silverAlphOutput.textContent = `${silverAlph.toFixed(0)} ℵ`;
    let bronzeUsd = 166667 * auraPrice;
    let bronzeAlph = bronzeUsd / alphPrice;
    bronzeUsdOutput.textContent = `$${bronzeUsd.toFixed(0)}`;
    bronzeAlphOutput.textContent = `${bronzeAlph.toFixed(0)} ℵ`;
    let ironUsd = 60000 * auraPrice;
    let ironAlph = ironUsd / alphPrice;
    ironUsdOutput.textContent = `$${ironUsd.toFixed(0)}`;
    ironAlphOutput.textContent = `${ironAlph.toFixed(0)} ℵ`;
}
document.addEventListener('DOMContentLoaded', async () => {
    console.log('DOM loaded, checking elements...');
    await fetchAlephiumPrice();
    await fetchAuraPrice();
    calcPrice();
});
export {};
//# sourceMappingURL=script.js.map