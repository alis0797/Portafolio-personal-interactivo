document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa responsive
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Animación de barras de progreso
    const skillSection = document.getElementById('habilidades');
    const progressBars = document.querySelectorAll('.progress');
    let skillsAnimated = false;

    const animateProgressBars = () => {
        progressBars.forEach(bar => {
            const progressValue = bar.getAttribute('data-progress');
            bar.style.width = progressValue + '%';
            bar.querySelector('span').textContent = progressValue + '%';
        });
        skillsAnimated = true;
    };

    const checkScrollForSkills = () => {
        const sectionTop = skillSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight * 0.75 && !skillsAnimated) {
            animateProgressBars();
        } else if (sectionTop > screenHeight || sectionTop < -skillSection.offsetHeight) {
            // Reiniciar animación si sale de la vista (opcional, para reanimar al volver a la sección)
            // progressBars.forEach(bar => {
            //     bar.style.width = '0%';
            //     bar.querySelector('span').textContent = '0%';
            // });
            // skillsAnimated = false;
        }
    };

    // Validacion de formulario en tiempo real
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formSuccessMessage = document.getElementById('formSuccess');

    const errorMessages = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        subject: document.getElementById('subjectError'),
        message: document.getElementById('messageError')
    };

    const showError = (input, message, errorElement) => {
        input.classList.add('is-invalid');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', errorElement.id);
    };

    const hideError = (input, errorElement) => {
        input.classList.remove('is-invalid');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        input.setAttribute('aria-invalid', 'false');
        input.removeAttribute('aria-describedby');
    };

    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validateInput = (input, errorElement, validationFn = null) => {
        if (input.value.trim() === '') {
            showError(input, 'Este campo es obligatorio.', errorElement);
            return false;
        } else if (validationFn && !validationFn(input.value.trim())) {
            showError(input, 'Por favor, introduce un email válido.', errorElement);
            return false;
        } else {
            hideError(input, errorElement);
            return true;
        }
    };

    // Event listeners para validación en tiempo real (blur y input)
    nameInput.addEventListener('blur', () => validateInput(nameInput, errorMessages.name));
    nameInput.addEventListener('input', () => validateInput(nameInput, errorMessages.name));

    emailInput.addEventListener('blur', () => validateInput(emailInput, errorMessages.email, isValidEmail));
    emailInput.addEventListener('input', () => validateInput(emailInput, errorMessages.email, isValidEmail));

    subjectInput.addEventListener('blur', () => validateInput(subjectInput, errorMessages.subject));
    subjectInput.addEventListener('input', () => validateInput(subjectInput, errorMessages.subject));

    messageInput.addEventListener('blur', () => validateInput(messageInput, errorMessages.message));
    messageInput.addEventListener('input', () => validateInput(messageInput, errorMessages.message));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateInput(nameInput, errorMessages.name);
        const isEmailValid = validateInput(emailInput, errorMessages.email, isValidEmail);
        const isSubjectValid = validateInput(subjectInput, errorMessages.subject);
        const isMessageValid = validateInput(messageInput, errorMessages.message);

        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Aquí simularías el envío del formulario, por ejemplo, con fetch() a un backend.
            // Para este ejemplo, solo mostraremos un mensaje de éxito.
            console.log('Formulario enviado:', {
                name: nameInput.value,
                email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value
            });

            formSuccessMessage.textContent = '¡Tu mensaje ha sido enviado con éxito! Te contactaré pronto.';
            formSuccessMessage.style.display = 'block';
            contactForm.reset(); // Limpia el formulario
            
            // Ocultar mensaje de éxito después de 5 segundos
            setTimeout(() => {
                formSuccessMessage.style.display = 'none';
            }, 5000);

        } else {
            console.log('Formulario tiene errores de validación.');
            formSuccessMessage.style.display = 'none'; // Asegúrate de que no se muestre el mensaje de éxito si hay errores
        }
    });

    // Event listener para la animación de habilidades al hacer scroll
    window.addEventListener('scroll', checkScrollForSkills);
    // Ejecutar al cargar la página por si la sección ya está visible
    checkScrollForSkills();
});document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa responsive
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Animación de barras de progreso
    const skillSection = document.getElementById('habilidades');
    const progressBars = document.querySelectorAll('.progress');
    let skillsAnimated = false;

    const animateProgressBars = () => {
        progressBars.forEach(bar => {
            const progressValue = bar.getAttribute('data-progress');
            bar.style.width = progressValue + '%';
            bar.querySelector('span').textContent = progressValue + '%';
        });
        skillsAnimated = true;
    };

    const checkScrollForSkills = () => {
        const sectionTop = skillSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight * 0.75 && !skillsAnimated) {
            animateProgressBars();
        } else if (sectionTop > screenHeight || sectionTop < -skillSection.offsetHeight) {
            // Reiniciar animación si sale de la vista (opcional, para reanimar al volver a la sección)
            // progressBars.forEach(bar => {
            //     bar.style.width = '0%';
            //     bar.querySelector('span').textContent = '0%';
            // });
            // skillsAnimated = false;
        }
    };

    // Validacion de formulario en tiempo real
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formSuccessMessage = document.getElementById('formSuccess');

    const errorMessages = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        subject: document.getElementById('subjectError'),
        message: document.getElementById('messageError')
    };

    const showError = (input, message, errorElement) => {
        input.classList.add('is-invalid');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', errorElement.id);
    };

    const hideError = (input, errorElement) => {
        input.classList.remove('is-invalid');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        input.setAttribute('aria-invalid', 'false');
        input.removeAttribute('aria-describedby');
    };

    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validateInput = (input, errorElement, validationFn = null) => {
        if (input.value.trim() === '') {
            showError(input, 'Este campo es obligatorio.', errorElement);
            return false;
        } else if (validationFn && !validationFn(input.value.trim())) {
            showError(input, 'Por favor, introduce un email válido.', errorElement);
            return false;
        } else {
            hideError(input, errorElement);
            return true;
        }
    };

    // Event listeners para validación en tiempo real (blur y input)
    nameInput.addEventListener('blur', () => validateInput(nameInput, errorMessages.name));
    nameInput.addEventListener('input', () => validateInput(nameInput, errorMessages.name));

    emailInput.addEventListener('blur', () => validateInput(emailInput, errorMessages.email, isValidEmail));
    emailInput.addEventListener('input', () => validateInput(emailInput, errorMessages.email, isValidEmail));

    subjectInput.addEventListener('blur', () => validateInput(subjectInput, errorMessages.subject));
    subjectInput.addEventListener('input', () => validateInput(subjectInput, errorMessages.subject));

    messageInput.addEventListener('blur', () => validateInput(messageInput, errorMessages.message));
    messageInput.addEventListener('input', () => validateInput(messageInput, errorMessages.message));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateInput(nameInput, errorMessages.name);
        const isEmailValid = validateInput(emailInput, errorMessages.email, isValidEmail);
        const isSubjectValid = validateInput(subjectInput, errorMessages.subject);
        const isMessageValid = validateInput(messageInput, errorMessages.message);

        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Aquí simularías el envío del formulario, por ejemplo, con fetch() a un backend.
            // Para este ejemplo, solo mostraremos un mensaje de éxito.
            console.log('Formulario enviado:', {
                name: nameInput.value,
                email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value
            });

            formSuccessMessage.textContent = '¡Tu mensaje ha sido enviado con éxito! Te contactaré pronto.';
            formSuccessMessage.style.display = 'block';
            contactForm.reset(); // Limpia el formulario
            
            // Ocultar mensaje de éxito después de 5 segundos
            setTimeout(() => {
                formSuccessMessage.style.display = 'none';
            }, 5000);

        } else {
            console.log('Formulario tiene errores de validación.');
            formSuccessMessage.style.display = 'none'; // Asegúrate de que no se muestre el mensaje de éxito si hay errores
        }
    });

    // Event listener para la animación de habilidades al hacer scroll
    window.addEventListener('scroll', checkScrollForSkills);
    // Ejecutar al cargar la página por si la sección ya está visible
    checkScrollForSkills();
});document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa responsive
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Animación de barras de progreso
    const skillSection = document.getElementById('habilidades');
    const progressBars = document.querySelectorAll('.progress');
    let skillsAnimated = false;

    const animateProgressBars = () => {
        progressBars.forEach(bar => {
            const progressValue = bar.getAttribute('data-progress');
            bar.style.width = progressValue + '%';
            bar.querySelector('span').textContent = progressValue + '%';
        });
        skillsAnimated = true;
    };

    const checkScrollForSkills = () => {
        const sectionTop = skillSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight * 0.75 && !skillsAnimated) {
            animateProgressBars();
        } else if (sectionTop > screenHeight || sectionTop < -skillSection.offsetHeight) {
            // Reiniciar animación si sale de la vista (opcional, para reanimar al volver a la sección)
            // progressBars.forEach(bar => {
            //     bar.style.width = '0%';
            //     bar.querySelector('span').textContent = '0%';
            // });
            // skillsAnimated = false;
        }
    };

    // Validacion de formulario en tiempo real
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formSuccessMessage = document.getElementById('formSuccess');

    const errorMessages = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        subject: document.getElementById('subjectError'),
        message: document.getElementById('messageError')
    };

    const showError = (input, message, errorElement) => {
        input.classList.add('is-invalid');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', errorElement.id);
    };

    const hideError = (input, errorElement) => {
        input.classList.remove('is-invalid');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        input.setAttribute('aria-invalid', 'false');
        input.removeAttribute('aria-describedby');
    };

    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validateInput = (input, errorElement, validationFn = null) => {
        if (input.value.trim() === '') {
            showError(input, 'Este campo es obligatorio.', errorElement);
            return false;
        } else if (validationFn && !validationFn(input.value.trim())) {
            showError(input, 'Por favor, introduce un email válido.', errorElement);
            return false;
        } else {
            hideError(input, errorElement);
            return true;
        }
    };

    // Event listeners para validación en tiempo real (blur y input)
    nameInput.addEventListener('blur', () => validateInput(nameInput, errorMessages.name));
    nameInput.addEventListener('input', () => validateInput(nameInput, errorMessages.name));

    emailInput.addEventListener('blur', () => validateInput(emailInput, errorMessages.email, isValidEmail));
    emailInput.addEventListener('input', () => validateInput(emailInput, errorMessages.email, isValidEmail));

    subjectInput.addEventListener('blur', () => validateInput(subjectInput, errorMessages.subject));
    subjectInput.addEventListener('input', () => validateInput(subjectInput, errorMessages.subject));

    messageInput.addEventListener('blur', () => validateInput(messageInput, errorMessages.message));
    messageInput.addEventListener('input', () => validateInput(messageInput, errorMessages.message));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateInput(nameInput, errorMessages.name);
        const isEmailValid = validateInput(emailInput, errorMessages.email, isValidEmail);
        const isSubjectValid = validateInput(subjectInput, errorMessages.subject);
        const isMessageValid = validateInput(messageInput, errorMessages.message);

        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Aquí simularías el envío del formulario, por ejemplo, con fetch() a un backend.
            // Para este ejemplo, solo mostraremos un mensaje de éxito.
            console.log('Formulario enviado:', {
                name: nameInput.value,
                email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value
            });

            formSuccessMessage.textContent = '¡Tu mensaje ha sido enviado con éxito! Te contactaré pronto.';
            formSuccessMessage.style.display = 'block';
            contactForm.reset(); // Limpia el formulario
            
            // Ocultar mensaje de éxito después de 5 segundos
            setTimeout(() => {
                formSuccessMessage.style.display = 'none';
            }, 5000);

        } else {
            console.log('Formulario tiene errores de validación.');
            formSuccessMessage.style.display = 'none'; // Asegúrate de que no se muestre el mensaje de éxito si hay errores
        }
    });

    // Event listener para la animación de habilidades al hacer scroll
    window.addEventListener('scroll', checkScrollForSkills);
    // Ejecutar al cargar la página por si la sección ya está visible
    checkScrollForSkills();
});