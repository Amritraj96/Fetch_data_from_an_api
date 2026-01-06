const apiUrl = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';
const tableBody = document.getElementById('tableBody');
const searchInput = document.getElementById('searchInput');

let cryptoData = [];


async function fetchData() {
    try {
       
        const data = await fetch(apiUrl).then(response => response.json());

       
        cryptoData = data;
        renderTable(cryptoData);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Call the function to load data
fetchData();


function renderTable(data) {
    tableBody.innerHTML = ''; // Clear existing rows

    data.forEach(item => {
        const row = document.createElement('tr');
        
        // Determine color for percentage (Green if > 0, Red if < 0)
        const percentChange = item.price_change_percentage_24h;
        const colorClass = percentChange >= 0 ? 'positive' : 'negative';

        row.innerHTML = `
            <td class="logo-cell">
                <img src="${item.image}" alt="${item.name}">
                <span>${item.name}</span>
            </td>
            <td class="symbol">${item.symbol}</td>
            <td class="price">$${item.current_price.toLocaleString()}</td>
            <td class="volume">$${item.total_volume.toLocaleString()}</td>
            <td class="percentage ${colorClass}">${percentChange.toFixed(2)}%</td>
            <td class="mkt-cap">Mkt Cap : $${item.market_cap.toLocaleString()}</td>
        `;

        tableBody.appendChild(row);
    });
}

// Search Logic
function handleSearch() {
    const query = searchInput.value.toLowerCase();
    
    const filteredData = cryptoData.filter(item => {
        return (
            item.name.toLowerCase().includes(query) || 
            item.symbol.toLowerCase().includes(query)
        );
    });

    renderTable(filteredData);
}

// Sort by Market Cap
function sortByMarketCap() {
    // Sort descending (highest first)
    const sortedData = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
    renderTable(sortedData);
}

// Sort by Percentage Change
function sortByPercentage() {
    // Sort descending (highest percentage first)
    const sortedData = [...cryptoData].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    renderTable(sortedData);
}


searchInput.addEventListener('keyup', handleSearch);