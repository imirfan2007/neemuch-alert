fetch('data/news.json')
.then(res => res.json())
.then(data => {
  const newsBox = document.getElementById('news');
  data.reverse().forEach(n => {
    const card = document.createElement('div');
    card.className = `
      bg-white p-4 rounded shadow
      hover:shadow-xl transition duration-500
      transform hover:-translate-y-1
    `;
    card.innerHTML = `
      <h3 class="font-bold text-lg mb-1">${n.title}</h3>
      <p class="text-sm text-gray-600 mb-2">${n.desc}</p>
      <span class="text-xs text-gray-400">${n.date}</span>
    `;
    newsBox.appendChild(card);
  });
});
