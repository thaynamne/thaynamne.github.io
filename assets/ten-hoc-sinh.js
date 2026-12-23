/* Ô nhập họ tên học sinh dùng chung cho Ôn tập đặc biệt */
(function () {
  function studentName() { try { return localStorage.getItem('thaynam-student-name') || ''; } catch (e) { return ''; } }
  function ensureNameBar() {
    if (document.getElementById('name-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'name-bar';
    bar.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:10px auto;padding:10px 14px;max-width:560px;background:#fff8e1;border:2px solid #ffd54f;border-radius:14px;font-weight:700;font-family:inherit';
    bar.innerHTML = '<label for="student-name">✏️ Họ tên của em:</label>' +
      '<input id="student-name" type="text" placeholder="Nhập họ tên" autocomplete="name" style="flex:1;min-width:160px;padding:9px 12px;border:2px solid #ffb300;border-radius:10px;font-size:16px">' +
      '<button id="save-name" type="button" style="padding:9px 16px;border:0;border-radius:10px;background:#fb8c00;color:#fff;font-weight:800;cursor:pointer">Lưu tên</button>' +
      '<span id="name-ok" style="color:#2e7d32"></span>';
    document.body.insertBefore(bar, document.body.firstChild);
    var input = bar.querySelector('#student-name');
    input.value = studentName();
    if (input.value) bar.querySelector('#name-ok').textContent = '✓ Đã lưu';
    function save() {
      try { localStorage.setItem('thaynam-student-name', input.value.trim()); } catch (e) {}
      bar.querySelector('#name-ok').textContent = input.value.trim() ? '✓ Đã lưu' : '';
    }
    bar.querySelector('#save-name').addEventListener('click', save);
    input.addEventListener('change', save);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureNameBar);
  else ensureNameBar();
})();
