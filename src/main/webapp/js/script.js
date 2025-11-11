document.querySelector('.search').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  document.querySelectorAll('.book-card').forEach(card => {
    const title = card.querySelector('.book-card__title').textContent.toLowerCase();
    const author = card.querySelector('.book-card__author').textContent.toLowerCase();
    card.style.display = title.includes(query) || author.includes(query) ? 'block' : 'none';
  });
});

document.querySelector('.filter').addEventListener('change', function () {
  const selected = this.value;
  document.querySelectorAll('.book-card').forEach(card => {
    const genre = card.getAttribute('data-genre');
    card.style.display = !selected || genre === selected ? 'block' : 'none';
  });
});

document.querySelectorAll('.book-card__btn').forEach(button => {
  button.addEventListener('click', e => {
    const card = e.target.closest('.book-card');
    const title = card.querySelector('.book-card__title').textContent;
    const author = card.querySelector('.book-card__author').textContent;

    const modal = document.querySelector('.modal');
    modal.classList.remove('hidden');
    modal.querySelector('.modal__title').textContent = title;
    modal.querySelector('.modal__details').textContent =
      `Author: ${author}\nGenre: ${card.dataset.genre}\nPublished: 20th century\nAvailability: In stock.`;
  });
});

document.querySelector('.modal__close').addEventListener('click', () => {
  document.querySelector('.modal').classList.add('hidden');
});

window.addEventListener('click', e => {
  if (e.target.classList.contains('modal')) {
    document.querySelector('.modal').classList.add('hidden');
  }
});
