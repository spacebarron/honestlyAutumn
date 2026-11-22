(function () {
      /* Keep the final two words of plain-text copy together at every viewport. */
      Array.prototype.forEach.call(document.querySelectorAll('p, .main-link > span > span, .brand > span:last-child, .stay-copy > span'), function (element) {
        if (element.childElementCount) return;
        var text = element.textContent.trim();
        var lastSpace = text.lastIndexOf(' ');
        if (lastSpace > 0) element.textContent = text.slice(0, lastSpace) + '\u00a0' + text.slice(lastSpace + 1);
      });

      var newsletterForm = document.getElementById('newsletter-form');
      var newsletterStatus = document.getElementById('newsletter-status');
      if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (event) {
          event.preventDefault();
          var button = newsletterForm.querySelector('button');
          button.textContent = 'Coming soon';
          newsletterStatus.textContent = 'Email signup is coming soon. Check back here shortly.';
        });
      }
}());
