const params = new URLSearchParams(window.location.search);
const index = params.get('index');

const articles = JSON.parse(localStorage.getItem('articles') || '[]');
const article = articles[index];

if (!article) {
  alert('المقال غير موجود!');
  window.location.href = "index.html";
}

document.getElementById('title').value = article.title;
document.getElementById('content').value = article.content;

const form = document.getElementById('editForm');
form.addEventListener('submit', function(e){
  e.preventDefault();

  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;
  const fileInput = document.getElementById('imageFile');
  const file = fileInput.files[0];

  if (file) {
    // إذا المستخدم رفع صورة جديدة
    const reader = new FileReader();
    reader.onload = function() {
      const img = new Image();
      img.src = reader.result;
      img.onload = function() {
        const maxWidth = 800;
        const maxHeight = 600;
        let width = img.width;
        let height = img.height;
        if (width > maxWidth || height > maxHeight) {
          const scale = Math.min(maxWidth / width, maxHeight / height);
          width *= scale;
          height *= scale;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        article.image = canvas.toDataURL('image/jpeg', 0.8);
        saveArticle();
      }
    }
    reader.readAsDataURL(file);
  } else {
    saveArticle();
  }

  function saveArticle() {
    article.title = title;
    article.content = content;
    articles[index] = article;
    localStorage.setItem('articles', JSON.stringify(articles));
    alert('تم حفظ التعديلات بنجاح!');
    window.location.href = "index.html";
  }
});
