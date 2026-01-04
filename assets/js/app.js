fetch('data/news.json')
.then(res => res.json())
.then(data => {
  const newsBox = document.getElementById('news');

  data.reverse().forEach(n => {
    const card = document.createElement('div');
    card.className = `
      bg-white rounded shadow
      hover:shadow-xl transition duration-500
      transform hover:-translate-y-1 overflow-hidden
    `;

    card.innerHTML = `
      <img src="${n.image}" 
           alt="news image"
           class="w-full h-40 object-cover">

      <div class="p-4">
        <h3 class="font-bold text-lg mb-1">${n.title}</h3>
        <p class="text-sm text-gray-600 mb-2">${n.desc}</p>
        <span class="text-xs text-gray-400">${n.date}</span>
      </div>
    `;

    newsBox.appendChild(card);
  });
});
