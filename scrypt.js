document.addEventListener('DOMContentLoaded', () => {
  const slidesData = [
    {
      title: 'FUSCE VITAE NIBH QUIS DIAM FERMENTUM',
      subtitle: 'Etiam adipiscing ultricies commodo.',
      color1: '#1e3c72',
      color2: '#2a5298'
    },
    {
      title: 'ULTRICIES PELLENTESQUE MASSA A PORTA',
      subtitle: 'Aliquam ipsum enim, hendrerit ut porta nec.',
      color1: '#134e5e',
      color2: '#71b280'
    },
    {
      title: 'ALIQUAM IPSUM ENIM HENDRERIT UT',
      subtitle: 'In eget mi dui, sit amet scelerisque nunc.',
      color1: '#3a1c71',
      color2: '#d76d77'
    },
    {
      title: 'NULLAM SED MAURIS UT LECTUS MOLLIS',
      subtitle: 'Donec hendrerit lacus ac massa ornare.',
      color1: '#232526',
      color2: '#414345'
    }
  ];

  const tabs = document.querySelectorAll('.hero-tabs .tab');
  const bannerTitle = document.querySelector('.hero-banner h1');
  const bannerSubtitle = document.querySelector('.hero-banner p');
  const gradStops = document.querySelectorAll('#skyGrad stop');

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach(item => item.classList.remove('active'));
      tab.classList.add('active');

      bannerTitle.style.opacity = 0;
      bannerSubtitle.style.opacity = 0;

      setTimeout(() => {
        const slide = slidesData[index];
        bannerTitle.textContent = slide.title;
        bannerSubtitle.textContent = slide.subtitle;
        
        if (gradStops.length >= 2) {
          gradStops[0].setAttribute('stop-color', slide.color1);
          gradStops[1].setAttribute('stop-color', slide.color2);
        }

        bannerTitle.style.opacity = 1;
        bannerSubtitle.style.opacity = 1;
      }, 150);
    });
  });

  // Переключение пунктов меню
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Форма поиска
  const searchForm = document.querySelector('.search-form');
  const searchInput = searchForm.querySelector('input');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      alert(`Вы искали: "${query}"`);
      searchInput.value = '';
    } else {
      searchInput.focus();
    }
  });
});
