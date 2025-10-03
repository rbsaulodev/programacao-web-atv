// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades
    initializeNavigation();
    initializeMobileMenu();
    initializeRegisterForm();
    initializeLoginForm(); // NOVO: Inicializa o formulário de login
});

/**
 * Função para scroll suave até uma seção
 * @param {string} sectionId - ID da seção alvo
 */
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Inicializar navegação suave
 */
function initializeNavigation() {
    // Selecionar todos os links de navegação
    const navLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeMobileMenu();
        });
    });
}

function initializeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');

    if (menuToggle && navMobile) {
        menuToggle.addEventListener('click', function() {
            toggleMobileMenu();
        });

        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navMobile.contains(event.target)) {
                closeMobileMenu();
            }
        });
    }
}

/**
 * Alternar visibilidade do menu mobile
 */
function toggleMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    menuToggle.classList.toggle('active');
    navMobile.classList.toggle('active');
}

function closeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    if (menuToggle && navMobile) {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
    }
}

/**
 * Validar e-mail usando regex
 * @param {string} email - E-mail a ser validado
 * @returns {boolean} - Se o e-mail é válido
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validar telefone brasileiro
 * @param {string} phone - Telefone a ser validado
 * @returns {boolean} - Se o telefone é válido
 */
function isValidPhone(phone) {
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return phoneRegex.test(phone);
}

/**
 * Exibir erros de campo
 * @param {string} fieldName - ID do campo
 * @param {string} message - Mensagem de erro
 */
function showFieldError(fieldName, message) {
    const input = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}Error`);

    if (input && errorElement) {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Limpar erros dos campos
 * @param {string} fieldName - ID do campo
 */
function clearFieldError(fieldName) {
    const input = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}Error`);

    if (input && errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}


function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário
        
        // Limpa erros anteriores
        clearFieldError('loginEmail');
        clearFieldError('loginPassword');

        // Pega os valores dos campos
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        const email = emailInput.value;
        const password = passwordInput.value;
        
        let isValid = true;

        // 1. Validação do E-mail
        if (!isValidEmail(email)) {
            showFieldError('loginEmail', 'Por favor, insira um e-mail válido.');
            isValid = false;
        }

        // 2. Validação da Senha
        if (password.length < 6) {
            showFieldError('loginPassword', 'A senha deve conter no mínimo 6 caracteres.');
            isValid = false;
        }

        // 3. Se tudo estiver válido, exibe no console
        if (isValid) {
            console.log(`E-mail: ${email}`);
            console.log(`Senha: ${password}`);
            console.log("Data/Hora: ", new Date().toLocaleString("pt-BR"));

            alert("Login efetuado com sucesso!\n\nVerifique o console do navegador (F12) para ver os dados.");
            loginForm.reset();
        }
    });

    // Limpa o erro ao digitar
    document.getElementById('loginEmail').addEventListener('input', () => clearFieldError('loginEmail'));
    document.getElementById('loginPassword').addEventListener('input', () => clearFieldError('loginPassword'));
}


let registerFormData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
};

function initializeRegisterForm() {
    const form = document.getElementById('registerForm');
    if(!form) return;

    const inputs = form.querySelectorAll('.form-input');

    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const fieldName = this.name;
            let value = this.value;

            if (fieldName === 'phone') {
                value = formatPhone(value);
                this.value = value;
            }

            registerFormData[fieldName] = value;
            clearFieldError(fieldName);
        });
    });

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        handleRegisterFormSubmit();
    });
}

function formatPhone(value) {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 2) {
        return `(${numbers}`;
    } else if (numbers.length <= 7) {
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else {
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
}

function validateRegisterField(fieldName, value) {
    let errorMessage = '';

    switch (fieldName) {
        case 'name':
            if (!value.trim()) errorMessage = 'Nome é obrigatório';
            else if (value.trim().length < 2) errorMessage = 'Nome deve ter pelo menos 2 caracteres';
            break;
        case 'email':
            if (!value.trim()) errorMessage = 'E-mail é obrigatório';
            else if (!isValidEmail(value)) errorMessage = 'E-mail inválido';
            break;
        case 'phone':
            if (!value.trim()) errorMessage = 'Telefone é obrigatório';
            else if (!isValidPhone(value)) errorMessage = 'Formato de telefone inválido. Use (XX) XXXXX-XXXX';
            break;
        case 'password':
            if (!value) errorMessage = 'Senha é obrigatória';
            else if (value.length < 6) errorMessage = 'Senha deve ter pelo menos 6 caracteres';
            break;
        case 'confirmPassword':
            if (!value) errorMessage = 'Confirmação de senha é obrigatória';
            else if (value !== registerFormData.password) errorMessage = 'As senhas não coincidem';
            break;
    }

    if (errorMessage) {
        showFieldError(fieldName, errorMessage);
        return false;
    }
    return true;
}

function validateRegisterForm() {
    let isFormValid = true;
    for (const fieldName in registerFormData) {
        const isFieldValid = validateRegisterField(fieldName, registerFormData[fieldName]);
        if (!isFieldValid) {
            isFormValid = false;
        }
    }
    return isFormValid;
}

function handleRegisterFormSubmit() {
    const submitBtn = document.getElementById('submitBtn');
    
    // Atualiza o objeto com os valores mais recentes
    Object.keys(registerFormData).forEach(key => {
        const element = document.getElementById(key);
        if(element) registerFormData[key] = element.value;
    });

    if (!validateRegisterForm()) {
        console.log("❌ Formulário de cadastro contém erros. Corrija os campos destacados.");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Cadastrando...';

    setTimeout(() => {
        console.log("=".repeat(50));
        console.log("✅ CADASTRO REALIZADO COM SUCESSO!");
        console.log("=".repeat(50));
        console.log("DADOS DO USUÁRIO:");
        console.log(`Nome: ${registerFormData.name}`);
        console.log(`E-mail: ${registerFormData.email}`);
        console.log(`Senha: ${registerFormData.password}`);
        console.log(`Telefone: ${registerFormData.phone}`);
        console.log("Data/Hora: ", new Date().toLocaleString("pt-BR"));
        console.log("=".repeat(50));

        alert("Cadastro realizado com sucesso!\n\nVerifique o console do navegador (F12) para ver os dados enviados.");

        document.getElementById('registerForm').reset();
        registerFormData = { name: '', email: '', password: '', confirmPassword: '', phone: '' };

        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = "Criar conta";
    }, 2000);
}