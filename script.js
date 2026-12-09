// 하단 연도
document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

// 인물 페이지 분류 필터
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const cat = btn.dataset.filter;
    document.querySelectorAll('.masonry figure').forEach(f => {
      f.style.display = (cat === 'all' || f.dataset.cat === cat) ? '' : 'none';
    });
  });
});

// 사진 크게 보기
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML =
  '<button class="lb-close" aria-label="닫기">×</button>' +
  '<button class="lb-prev" aria-label="이전">‹</button>' +
  '<img alt="">' +
  '<button class="lb-next" aria-label="다음">›</button>' +
  '<span class="lb-count"></span>';
document.body.appendChild(lb);

let list = [];
let idx = 0;

function show(i) {
  idx = (i + list.length) % list.length;
  lb.querySelector('img').src = list[idx].src;
  lb.querySelector('.lb-count').textContent = (idx + 1) + ' / ' + list.length;
}

document.addEventListener('click', e => {
  const fig = e.target.closest('.zoom');
  if (fig) {
    list = [...document.querySelectorAll('.zoom img')].filter(img => img.offsetParent !== null);
    show(list.indexOf(fig.querySelector('img')));
    lb.classList.add('open');
  } else if (e.target.closest('.lb-prev')) {
    show(idx - 1);
  } else if (e.target.closest('.lb-next')) {
    show(idx + 1);
  } else if (e.target.closest('.lb-close') || e.target === lb) {
    lb.classList.remove('open');
  }
});

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lb.classList.remove('open');
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});

// 사진 우클릭과 드래그 저장 방지
document.addEventListener('contextmenu', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
