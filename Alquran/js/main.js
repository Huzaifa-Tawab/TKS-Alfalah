// Mobile navigation
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Free trial form: opens the visitor's email app with the details filled in.
// No server is needed, so the site can be hosted on GitHub Pages.
(function () {
  var form = document.getElementById('trial-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var TO = 'info@tksalfalah.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = form.querySelectorAll('[required]');
    for (var i = 0; i < required.length; i++) {
      if (!required[i].checkValidity()) {
        required[i].reportValidity();
        required[i].focus();
        return;
      }
    }
    var v = function (id) { return (document.getElementById(id).value || '').trim(); };
    var body = [
      'Assalamu alaikum,',
      '',
      'I would like to book a free trial class.',
      '',
      'Parent / guardian: ' + v('parent'),
      'Student: ' + v('student') + ' (age ' + v('age') + ')',
      'Email: ' + v('email'),
      'Phone / WhatsApp: ' + (v('phone') || '-'),
      'Course: ' + v('course'),
      'Time zone: ' + v('timezone'),
      'Tutor preference: ' + v('tutor'),
      'Preferred days & times: ' + (v('times') || '-'),
      '',
      'JazakAllah khair'
    ].join('\n');
    var subject = 'Free Trial Class Request - ' + v('student');
    window.location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email app should now be open. Please press Send. If nothing opened, email us at ' + TO + '.';
  });
})();
