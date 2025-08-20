// Hisse senetleri için RSS URL'lerini tanımla (Nasdaq’tan alınacak)
const stockFeeds = {
    'pltr': 'https://www.nasdaq.com/feed/rssoutbound?symbol=pltr',
    'aapl': 'https://www.nasdaq.com/feed/rssoutbound?symbol=aapl',
    'tsla': 'https://www.nasdaq.com/feed/rssoutbound?symbol=TSLA',
    'nvda': 'https://www.nasdaq.com/feed/rssoutbound?symbol=NVDA',
    'nflx': 'https://www.nasdaq.com/feed/rssoutbound?symbol=NFLX',
    'goog':  'https://www.nasdaq.com/feed/rssoutbound?symbol=GOOG',
    'intc':  'https://www.nasdaq.com/feed/rssoutbound?symbol=INTC'
};

// Haberlerin yüklendiği div
const newsContainer = document.getElementById('newsContainer');
const searchInput = document.getElementById('searchInput');

// Belirli bir hisse senedi için haberleri çek
function fetchNewsForStock() {
    const searchTerm = (searchInput.value || '').toLowerCase().trim();
    if (!searchTerm || !stockFeeds[searchTerm]) {
        newsContainer.innerHTML = '<p>Lütfen geçerli bir hisse senedi sembolü girin (ör. PLTR, AAPL, TSLA).</p>';
        return;
    }

    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(stockFeeds[searchTerm])}`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('RSS beslemesi alınamadı.');
            }
            return response.json();
        })
        .then(data => {
            newsContainer.innerHTML = ''; // Önceki içeriği temizle
            if (data.items && data.items.length > 0) {
                data.items.forEach(item => {
                    const newsCard = document.createElement('div');
                    newsCard.className = 'news-card';
                    newsCard.innerHTML = `
                        <h3>${item.title || 'Başlık Yok'}</h3>
                        <p>${item.description || 'Açıklama Yok'}</p>
                        <p><strong>Yayın Tarihi:</strong> ${item.pubDate || 'Tarih Yok'}</p>
                        <a href="${item.link || '#'}" target="_blank">Haberi Oku</a>
                    `;
                    newsContainer.appendChild(newsCard);
                });
            } else {
                newsContainer.innerHTML = '<p>Bu hisse senedi için haber bulunamadı.</p>';
            }
        })
        .catch(error => {
            newsContainer.innerHTML = '<p>Haberler yüklenirken hata oluştu: ' + error.message + '</p>';
            console.error('Hata:', error);
        });
}

// Sayfa yüklendiğinde varsayılan olarak boş bir mesaj göster
document.addEventListener('DOMContentLoaded', () => {
    newsContainer.innerHTML = '<p>Lütfen bir hisse senedi sembolü girin ve "Ara"ya tıklayın.</p>';
});

// Arama butonuna tıklandığında haberleri getir
document.querySelector('button').addEventListener('click', fetchNewsForStock);