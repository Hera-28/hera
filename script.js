
const filterButtons = document.querySelectorAll('.skill-buttons button');
const skillCards = document.querySelectorAll('.skill-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove('selected');
        });

        button.classList.add('selected');

        skillCards.forEach(card => {
            const category = card.dataset.category;

            if (selectedFilter === 'all' || category === selectedFilter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

const messageInput = document.getElementById('message');
const charCount = document.getElementById('charCount');

messageInput.addEventListener('input', () => {
    charCount.textContent = messageInput.value.length;
});

const contactForm = document.getElementById('contactForm');
const notice = document.getElementById('notice');

contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    if (
        name.value.trim() === '' ||
        email.value.trim() === '' ||
        subject.value.trim() === '' ||
        message.value.trim() === ''
    ) {
        notice.textContent = 'Please fill in all fields.';
        notice.style.display = 'block';
        return;
    }

    if (!email.checkValidity()) {
        notice.textContent = 'Please enter a valid email address.';
        notice.style.display = 'block';
        email.focus();
        return;
    }

    notice.textContent = 'Thank you! Your message has been received.';
    notice.style.display = 'block';

    contactForm.reset();
    charCount.textContent = '0';
});

const copyEmail = document.getElementById('copyEmail');

copyEmail.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('heraedu123@gmail.com');

        copyEmail.innerHTML = '<i class="fa-solid fa-check"></i>';

        setTimeout(() => {
            copyEmail.innerHTML = '<i class="fa-regular fa-copy"></i>';
        }, 2000);
    } catch {
        notice.textContent = 'Unable to copy email. Please copy it manually.';
        notice.style.display = 'block';
    }
});

const topButton = document.getElementById('topButton');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        topButton.classList.add('show');
    } else {
        topButton.classList.remove('show');
    }
});

topButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('header[id], main section[id]');

window.addEventListener('scroll', () => {
    let currentSection = 'home';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});
