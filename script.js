(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var form = document.getElementById('enrollForm');
  var done = document.getElementById('formDone');
  var summary = document.getElementById('doneSummary');
  var wa = document.getElementById('waLink');
  var mail = document.getElementById('mailLink');
  var edit = document.getElementById('editBtn');
  if (!form) return;

  function setErr(name, msg) {
    var input = form.querySelector('[name="' + name + '"]');
    var box = form.querySelector('.err[data-for="' + name + '"]');
    var field = input ? input.closest('.field') : null;
    if (field) field.classList.toggle('invalid', !!msg);
    if (box) box.textContent = msg || '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var program = form.program.value;
    var ok = true;

    if (name.length < 3) { setErr('name', 'اكتب اسم الطالب كاملًا.'); ok = false; } else setErr('name', '');
    var digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 9) { setErr('phone', 'أدخل رقم جوال صحيح، مثال 0551234567.'); ok = false; } else setErr('phone', '');
    if (!program) { setErr('program', 'اختر البرنامج المطلوب.'); ok = false; } else setErr('program', '');
    if (!ok) {
      var firstBad = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstBad) firstBad.focus();
      return;
    }

    var slot = form.slot.value;
    var note = form.note.value.trim();
    var text = 'طلب حصة تجريبية — دار الإتقان\n'
      + 'الاسم: ' + name + '\n'
      + 'الجوال: ' + phone + '\n'
      + 'البرنامج: ' + program + '\n'
      + 'الوقت المناسب: ' + slot
      + (note ? '\nملاحظة: ' + note : '');

    summary.textContent = name + ' — ' + program + ' · ' + slot + '. راجع البيانات ثم أرسلها لقسم التسجيل.';
    wa.href = 'https://wa.me/966500000000?text=' + encodeURIComponent(text);
    mail.href = 'mailto:admissions@daralitqan.sa?subject='
      + encodeURIComponent('طلب حصة تجريبية — ' + name)
      + '&body=' + encodeURIComponent(text);

    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (edit) {
    edit.addEventListener('click', function () {
      done.hidden = true;
      form.hidden = false;
      form.name.focus();
    });
  }
})();
