const params = new URLSearchParams(window.location.search);
const index = params.get('index');

const articles = JSON.parse(localStorage.getItem('articles') || '[]');
const article = articles[index];

const container = document.getElementById('article-container');

if(article){
  container.innerHTML = `
    <div class="card shadow-sm p-3">
      <div class="row g-3 align-items-center">
        <div class="col-lg-5">
          <img src="${article.image}" class="article-image" alt="صورة المقال">
        </div>
        <div class="col-lg-7">
          <div class="mb-3">
            <div class="article-label">العنوان:</div>
            <h2 class="card-title">${article.title}</h2>
          </div>
          <div>
            <div class="article-label">الوصف:</div>
            <p class="card-text">${article.content}</p>
          </div>
          <a href="index.html" class="btn btn-secondary mt-3">⬅ رجوع للمقالات</a>
        </div>
      </div>
    </div>
  `;
} else {
  container.innerHTML = `
    <div class="alert alert-danger text-center">
      المقال غير موجود!
    </div>
    <a href="index.html" class="btn btn-secondary mt-3">⬅ رجوع للمقالات</a>
  `;
}
