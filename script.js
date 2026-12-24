document.getElementById('hero-subtitle').innerHTML = hero.subtitle
  .map((j) => {
    return `
    <span class="subtitle-dash">/</span><span>${j}</span>
  `;
  })
  .join('')
  .concat(`<span class="subtitle-dash"> /</span>`);
//document.getElementById("hero-intro").textContent = hero.intro;
document.getElementById('hero-cv-link').href = hero.cvLink;
document.getElementById('hero-mail-link').href = hero.mailLink;
document.getElementById('hero-linkedin-link').href = hero.linkedinLink;
document.getElementById('hero-itchio-link').href = hero.itchioLink;

document.getElementById('about-description').innerHTML = about.description
  .map((j) => {
    return `
    <p class="text-lg text-gray-400 leading-relaxed">
        ${j}
    </p>
  `;
  })
  .join('');

/* document.getElementById("about-section1-title").textContent =
  about.section1.title;
document.getElementById("about-section1-subtitle").textContent =
  about.section1.subtitle;

document.getElementById("about-section2-title").textContent =
  about.section2.title;
document.getElementById("about-section2-subtitle").textContent =
  about.section2.subtitle;

document.getElementById("about-section3-title").textContent =
  about.section3.title;
document.getElementById("about-section3-subtitle").textContent =
  about.section3.subtitle;

document.getElementById("about-section4-title").textContent =
  about.section4.title;
document.getElementById("about-section4-subtitle").textContent =
  about.section4.subtitle; */

document.getElementById('whatIDo-section1-title').textContent = whatIDo.section1.title;
document.getElementById('whatIDo-section1-text').textContent = whatIDo.section1.text;

document.getElementById('whatIDo-section2-title').textContent = whatIDo.section2.title;
document.getElementById('whatIDo-section2-text').textContent = whatIDo.section2.text;

document.getElementById('whatIDo-section3-title').textContent = whatIDo.section3.title;
document.getElementById('whatIDo-section3-text').textContent = whatIDo.section3.text;

document.getElementById('whatIDo-section4-title').textContent = whatIDo.section4.title;
document.getElementById('whatIDo-section4-text').textContent = whatIDo.section4.text;

document.getElementById('whatIDo-section5-title').textContent = whatIDo.section5.title;
document.getElementById('whatIDo-section5-text').textContent = whatIDo.section5.text;

work.forEach((p) => {
  document.getElementById('work-container').appendChild(addProjectCard(p));
  //document.getElementById("modals-container").appendChild(addModal(p));
});

projects.forEach((p) => {
  document.getElementById('projects-container').appendChild(addProjectCard(p));
  //document.getElementById("modals-container").appendChild(addModal(p));
});

smallProjects.forEach((p) => {
  document.getElementById('small-projects-container').appendChild(addSmallProjectCard(p));
});

document.getElementById('contact-mail-link').href = hero.mailLink;
document.getElementById('contact-linkedin-link').href = hero.linkedinLink;
document.getElementById('contact-itchio-link').href = hero.itchioLink;

function addProjectCard(p) {
  const cardTemplate = document.getElementById('portfolio-card-template').content.cloneNode(true);

  cardTemplate.querySelector('.portfolio-card-title').textContent = p.title;
  cardTemplate.querySelector('.portfolio-card-subtitle').textContent = p.subtitle;

  cardTemplate.querySelector('.portfolio-tags-container').innerHTML = p.tags
    .map((j, i) => addTag(j, i))
    .join('');

  cardTemplate.querySelector('.portfolio-card-image').src = p.image;

  cardTemplate.querySelector('.portfolio-card-video').src = p.video;

  //cardTemplate.querySelector(".card-onclick").classList.add(p.id + "-modal-button");

  return cardTemplate;
}

function addSmallProjectCard(p) {
  const cardTemplate = document
    .getElementById('small-portfolio-card-template')
    .content.cloneNode(true);

  cardTemplate.querySelector('.small-portfolio-card-title').textContent = p.title;

  cardTemplate.querySelector('.portfolio-tags-container').innerHTML = p.tags
    .map((j, i) => addTag(j, i))
    .join('');

  cardTemplate.querySelector('.small-portfolio-card-image').src = p.image;

  /* cardTemplate.querySelector(".card-onclick").onclick = () => {
    window.open(p.link, "_blank", "noopener,noreferrer");
  }; */

  return cardTemplate;
}

function addModal(p) {
  const modalTemplate = document.getElementById('modal-template').content.cloneNode(true);

  modalTemplate.querySelector('.modal-parent').id = p.id + '-modal';
  modalTemplate.querySelector('.modal-title').textContent = p.title;

  modalTemplate.querySelector('.modal-tags-container').innerHTML = p.tags
    .map((j, i) => addTag(j, i))
    .join('');

  modalTemplate.querySelector('.modal-video').src = p.video;

  modalTemplate.querySelector('.modal-description').innerHTML = p.description
    .map((j) => {
      return `
    <p class="text-lg mb-8">
        ${j}
    </p>
  `;
    })
    .join('');

  return modalTemplate;
}

function addTag(t, i) {
  return `
    <span class="portfolio-tag">${t}</span>
  `;
}

/*=============== SHOW MODAL ===============*/
const showModal = (openButton, modalContent) => {
  const openBtn = document.querySelector(openButton);
  const modalContainer = document.getElementById(modalContent);

  if (openBtn && modalContainer) {
    openBtn.addEventListener('click', () => {
      modalContainer.classList.add('show-modal');
      document.querySelector('body').style.overflowY = 'hidden';

      window.onclick = function (event) {
        if (event.target == modalContainer) {
          modalContainer.classList.remove('show-modal');
          document.querySelector('body').style.overflowY = 'scroll';
        }
      };
    });
  }
};

showModal('.twilightcore-modal-button', 'twilightcore-modal');
showModal('.togeemu-modal-button', 'togeemu-modal');
showModal('.bodycombat-modal-button', 'bodycombat-modal');
showModal('.danievan-modal-button', 'danievan-modal');
showModal('.brokenechoes-modal-button', 'brokenechoes-modal');
showModal('.hitchhiker-modal-button', 'hitchhiker-modal');
showModal('.pinzo-modal-button', 'pinzo-modal');

/*=============== CLOSE MODAL ===============*/
function closeModal() {
  const modalContainer = document.getElementsByClassName('show-modal')[0];
  modalContainer.classList.remove('show-modal');
  document.querySelector('body').style.overflowY = 'scroll';
}

const closeBtn = document.querySelectorAll('#close-modal');
closeBtn.forEach((c) => c.addEventListener('click', closeModal));

/*=============== FACTS ===============*/
let lastNum = -1;

function refact() {
  const randomMessage = () => {
    let result = Math.floor(Math.random() * facts.length);

    while (result == lastNum) {
      result = Math.floor(Math.random() * facts.length);
    }

    lastNum = result;

    return facts[result];
  };

  document.getElementById('fact-container').innerHTML = randomMessage();
}

const refactBtn = document.querySelectorAll('.refact-button');
refactBtn.forEach((c) => c.addEventListener('click', refact));
refact();

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('nav-menu-container');

  if (getComputedStyle(menu).display === 'none') {
    menu.style.display = 'flex';
  } else {
    menu.style.display = 'none';
  }
}

// Close mobile menu when clicking on a link
document.querySelectorAll('#nav-menu-container a').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('nav-menu-container').style.display = 'none';
  });
});
