(function () {
  var body = document.body;
  var reveals = document.querySelectorAll('.reveal');
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  var faqQuestions = document.querySelectorAll('.faq-question');

  if ('IntersectionObserver' in window && reveals.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in');
    });
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
      body.classList.toggle('menu-open');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        body.classList.remove('menu-open');
      });
    });
  }

  faqQuestions.forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq-item');
      var answer = item ? item.querySelector('.faq-answer') : null;
      var expanded = button.getAttribute('aria-expanded') === 'true';

      faqQuestions.forEach(function (otherBtn) {
        if (otherBtn !== button) {
          otherBtn.setAttribute('aria-expanded', 'false');
          var otherItem = otherBtn.closest('.faq-item');
          var otherAnswer = otherItem ? otherItem.querySelector('.faq-answer') : null;
          if (otherAnswer) {
            otherAnswer.style.maxHeight = '0px';
          }
        }
      });

      button.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.style.maxHeight = expanded ? '0px' : answer.scrollHeight + 'px';
      }
    });
  });

  var sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (link) {
      byId[link.getAttribute('href')] = link;
    });

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          var id = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.removeAttribute('aria-current');
          });
          if (byId[id]) {
            byId[id].setAttribute('aria-current', 'true');
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
