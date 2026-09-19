const { execSync } = require('child_process');
const fs = require('fs');

// We can inject a script to check scrollWidth
const html = fs.readFileSync('index.html', 'utf8');
const testScript = `
<script>
window.addEventListener('load', () => {
  const bad = [];
  document.querySelectorAll('*').forEach(el => {
    if (el.getBoundingClientRect().right > 390) {
      bad.push({ tag: el.tagName, id: el.id, class: el.className, right: el.getBoundingClientRect().right });
    }
  });
  console.log('OVERFLOW_ELEMENTS:', JSON.stringify(bad.slice(0, 10)));
});
</script>
`;
fs.writeFileSync('scratch/test_overflow.html', html.replace('</body>', testScript + '</body>'));
