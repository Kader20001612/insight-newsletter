document.getElementById('subscribe-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (name && email) {
    alert(`شكرًا ${name}! تم تسجيلك في نشرة Insight بنجاح.`);
    // هنا يمكنك لاحقًا ربط API أو تحويل المستخدم إلى صفحة الشكر
  } else {
    alert('يرجى ملء جميع الحقول.');
  }
});
S