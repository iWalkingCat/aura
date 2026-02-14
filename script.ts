import { addressFromContractId } from './utils.js';

// Доступ к элементам

const degenUsdOutput = document.getElementById('degenUsdOutput') as HTMLSpanElement
const diamondUsdOutput = document.getElementById('diamondUsdOutput') as HTMLSpanElement
const platinumUsdOutput = document.getElementById('platinumUsdOutput') as HTMLSpanElement
const goldUsdOutput = document.getElementById('goldUsdOutput') as HTMLSpanElement
const silverUsdOutput = document.getElementById('silverUsdOutput') as HTMLSpanElement
const bronzeUsdOutput = document.getElementById('bronzeUsdOutput') as HTMLSpanElement
const ironUsdOutput = document.getElementById('ironUsdOutput') as HTMLSpanElement
const noneUsdOutput = document.getElementById('noneUsdOutput') as HTMLSpanElement

const degenAlphOutput = document.getElementById('degenAlphOutput') as HTMLSpanElement
const diamondAlphOutput = document.getElementById('diamondAlphOutput') as HTMLSpanElement
const platinumAlphOutput = document.getElementById('platinumAlphOutput') as HTMLSpanElement
const goldAlphOutput = document.getElementById('goldAlphOutput') as HTMLSpanElement
const silverAlphOutput = document.getElementById('silverAlphOutput') as HTMLSpanElement
const bronzeAlphOutput = document.getElementById('bronzeAlphOutput') as HTMLSpanElement
const ironAlphOutput = document.getElementById('ironAlphOutput') as HTMLSpanElement
const noneAlphOutput = document.getElementById('noneAlphOutput') as HTMLSpanElement


// Переменная для цены ALPH
let alphPrice: number = 0
let auraPrice: number = 0
// Доступ к элементу с ценой ALPH
const alphPriceOutput = document.getElementById('alphPriceOutput') as HTMLSpanElement
const auraPriceOutput = document.getElementById('auraPriceOutput') as HTMLSpanElement
// Загрузка цены ALPH
async function fetchAlephiumPrice() {
    try {
        const response = await fetch(
            'https://api.coingecko.com/api/v3/simple/price?ids=alephium&vs_currencies=usd'
        );
        const data = await response.json();
        
        // Получаем цену в USD
        const price = data.alephium.usd;

        // Добавляем в переменную с ценой для рассчета
        alphPrice = data.alephium.usd;
        
        // Обновляем элемент на странице
        alphPriceOutput.textContent = `${price.toFixed(4)}$`;
    } catch (error) {
        console.error('Ошибка при получении цены Alephium:', error);
        alphPriceOutput.textContent = `Error`;
    }
}
fetchAlephiumPrice(); // Вызываем функцию при загрузке страницы
setInterval(fetchAlephiumPrice, 120000); // Обновляем цену каждые 60 секунд (опционально)

// Загрузка цены AURA
async function fetchAuraPrice() {
    try {
        const response = await fetch(
            'https://api.coingecko.com/api/v3/simple/price?ids=aura-4&vs_currencies=usd'
        );
        const data = await response.json();
        
        // Получаем цену в USD
        const price = data["aura-4"].usd;

        // Добавляем в переменную с ценой для рассчета
        auraPrice = data["aura-4"].usd;
        
        // Обновляем элемент на странице
        auraPriceOutput.textContent = `${price.toFixed(4)}$`;
    } catch (error) {
        console.error('Ошибка при получении цены Aura:', error);
        auraPriceOutput.textContent = `Error`;
    }
}
fetchAuraPrice(); // Вызываем функцию при загрузке страницы
setInterval(fetchAuraPrice, 120000); // Обновляем цену каждые 60 секунд (опционально)

function calcPrice(): void {
    let degenUsd: number = 1000000 * auraPrice
    let degenAlph: number = degenUsd / alphPrice
    degenUsdOutput.textContent = `$${degenUsd.toFixed(0)}`
    degenAlphOutput.textContent = `${degenAlph.toFixed(0)} ℵ`

    let diamondUsd: number = 833333 * auraPrice
    let diamondAlph: number = diamondUsd / alphPrice
    diamondUsdOutput.textContent = `$${diamondUsd.toFixed(0)}`
    diamondAlphOutput.textContent = `${diamondAlph.toFixed(0)} ℵ`

    let platinumUsd: number = 666667 * auraPrice
    let platinumAlph: number = platinumUsd / alphPrice
    platinumUsdOutput.textContent = `$${platinumUsd.toFixed(0)}`
    platinumAlphOutput.textContent = `${platinumAlph.toFixed(0)} ℵ`

    let goldUsd: number = 500000 * auraPrice
    let goldAlph: number = goldUsd / alphPrice
    goldUsdOutput.textContent = `$${goldUsd.toFixed(0)}`
    goldAlphOutput.textContent = `${goldAlph.toFixed(0)} ℵ`

    let silverUsd: number = 333333 * auraPrice
    let silverAlph: number = silverUsd / alphPrice
    silverUsdOutput.textContent = `$${silverUsd.toFixed(0)}`
    silverAlphOutput.textContent = `${silverAlph.toFixed(0)} ℵ`

    let bronzeUsd: number = 166667 * auraPrice
    let bronzeAlph: number = bronzeUsd / alphPrice
    bronzeUsdOutput.textContent = `$${bronzeUsd.toFixed(0)}`
    bronzeAlphOutput.textContent = `${bronzeAlph.toFixed(0)} ℵ`

    let ironUsd: number = 60000 * auraPrice
    let ironAlph: number = ironUsd / alphPrice
    ironUsdOutput.textContent = `$${ironUsd.toFixed(0)}`
    ironAlphOutput.textContent = `${ironAlph.toFixed(0)} ℵ`
}




document.addEventListener('DOMContentLoaded', async () => {
    console.log('DOM loaded, checking elements...');
    await fetchAlephiumPrice();
    await fetchAuraPrice();
    calcPrice()
});