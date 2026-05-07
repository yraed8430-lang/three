const form = document.getElementById('contactForm');
const confirmation = document.getElementById('confirmation');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  // هنا ممكن تعمل ارسال وهمي للبيانات
  confirmation.classList.remove('hidden');

  // مسح النموذج بعد 2 ثانية
  setTimeout(() => {
    confirmation.classList.add('hidden');
    form.reset();
  }, 2000);
});
