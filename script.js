// Optional reveal effects. Content remains visible without JavaScript.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.case, .service-list article, .timeline article').forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}

const form = document.getElementById('estimate-form');
const type = document.getElementById('site-type');
const sections = document.getElementById('extra-sections');
const total = document.getElementById('estimate-total');
const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
function calculate() {
    const extras = [...form.querySelectorAll('input:checked')];
    const amount = Number(type.value) + Number(sections.value) + extras.reduce((sum, item) => sum + Number(item.value), 0);
    total.textContent = money(amount);
    document.getElementById('copy-status').textContent = '';
    const details = ['Расчёт NIPANATA.DEV', type.selectedOptions[0].textContent, 'Дополнительные блоки: ' + sections.selectedOptions[0].textContent, ...extras.map(x => x.parentElement.textContent.trim()), 'Предварительно от ' + money(amount), '', 'Расскажите о вашем проекте: '];
    document.getElementById('email-estimate').href = 'https://e.mail.ru/compose/?To=nipanata.dev%40mail.ru&Subject=' + encodeURIComponent('Обсуждение проекта — NIPANATA.DEV') + '&Body=' + encodeURIComponent(details.join('\n'));
    return amount;
}
form.addEventListener('change', calculate);
form.addEventListener('submit', event => event.preventDefault());
document.getElementById('copy-estimate').addEventListener('click', async () => {
    const amount = calculate();
    const details = ['Расчёт NIPANATA.DEV', type.selectedOptions[0].textContent, 'Дополнительные блоки: ' + sections.selectedOptions[0].textContent, ...[...form.querySelectorAll('input:checked')].map(x => x.parentElement.textContent.trim()), 'Предварительно от ' + money(amount)];
    try { await navigator.clipboard.writeText(details.join('\n')); document.getElementById('copy-status').textContent = 'Расчёт скопирован.'; }
    catch { document.getElementById('copy-status').textContent = 'Не удалось скопировать. Можно выделить сумму вручную.'; }
});
calculate();
const progress = document.querySelector('.scroll-progress');
function updateProgress() { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = (max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0) + '%'; }
addEventListener('scroll', updateProgress, {passive:true}); addEventListener('resize', updateProgress); updateProgress();

const copyEmail = document.getElementById('copy-email');
copyEmail.addEventListener('click', async () => {
    const status = document.getElementById('email-status');
    try { await navigator.clipboard.writeText('nipanata.dev@mail.ru'); status.textContent = 'Адрес скопирован.'; }
    catch { status.textContent = 'Вы можете выделить адрес и скопировать его вручную.'; }
});
