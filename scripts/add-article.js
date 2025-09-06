const form = document.getElementById('addArticleForm');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const fileInput = document.getElementById('image');
  const file = fileInput.files[0];

  if (!file) {
    alert('يرجى اختيار صورة!');
    return;
  }

  const reader = new FileReader();
  reader.onload = function() {
    const img = new Image();
    img.src = reader.result;

    img.onload = function() {
      const maxWidth = 800;   
      const maxHeight = 600;  
      let width = img.width;
      let height = img.height;

      if(width > maxWidth || height > maxHeight){
        const scale = Math.min(maxWidth / width, maxHeight / height);
        width = width * scale;
        height = height * scale;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const resizedImage = canvas.toDataURL('image/jpeg', 0.8); 

      const articles = JSON.parse(localStorage.getItem('articles') || '[]');
      const newArticle = {
        title: document.getElementById('title').value,
        image: resizedImage,
        content: document.getElementById('content').value
      };
      articles.push(newArticle);
      localStorage.setItem('articles', JSON.stringify(articles));

      alert('تم إضافة المقال بنجاح!');
      window.location.href = "index.html";
    }
  }

  reader.readAsDataURL(file);
});
