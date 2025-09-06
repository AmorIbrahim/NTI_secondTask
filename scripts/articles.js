document.getElementById('year').textContent = new Date().getFullYear();

const articlesContainer = document.getElementById('articles-container');
const articles = JSON.parse(localStorage.getItem('articles') || '[]');

function renderArticles() {
  articlesContainer.innerHTML = '';
  articles.forEach((article, idx) => {
    const shortContent = article.content.length > 100 
      ? article.content.substring(0, 100) + '...' 
      : article.content;

    const card = document.createElement('div');
    card.classList.add('col-md-4');

    card.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${article.image}" class="card-img-top" alt="صورة المقال">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${article.title}</h5>
          <p class="card-text flex-grow-1">${shortContent}</p>
          <div class="d-flex justify-content-between mt-2">
            <a href="view-article.html?index=${idx}" class="btn btn-primary">اقرأ المزيد</a>
            <button class="btn btn-warning edit-btn">✏ تعديل</button>
            <button class="btn btn-danger delete-btn">🗑 حذف</button>
          </div>
        </div>
      </div>
    `;
    articlesContainer.appendChild(card);

    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      if (confirm('هل أنت متأكد أنك تريد حذف هذا المقال؟')) {
        articles.splice(idx, 1);
        localStorage.setItem('articles', JSON.stringify(articles));
        renderArticles(); 
      }
    });

    const editBtn = card.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => {
      window.location.href = `edit-article.html?index=${idx}`;
    });
  });
}

renderArticles();
