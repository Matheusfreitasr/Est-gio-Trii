document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    const phoneInput = document.getElementById('telefone');
    const selectInput = document.getElementById('servico');

    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) value = value.slice(0, 11);

        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length > 5) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
        } else {
            value = value.replace(/^(\d*)/, '($1');
        }
        
        e.target.value = value;
    });

    selectInput.addEventListener('change', function() {
        if (this.value) {
            this.classList.remove('empty');
        } else {
            this.classList.add('empty');
        }
    });

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    
    const isValidPhone = (phone) => phone.replace(/\D/g, '').length >= 10;

    const setError = (input, hasError) => {
        const parent = input.closest('.input-group');
        if (hasError) {
            input.classList.add('error');
            input.setAttribute('aria-invalid', 'true');
            parent.classList.add('has-error');
        } else {
            input.classList.remove('error');
            input.removeAttribute('aria-invalid');
            parent.classList.remove('has-error');
        }
    };

    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) setError(input, false);
        });
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', () => setError(input, false));
        }
    });

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let isFormValid = true;

        inputs.forEach(input => {
            const value = input.value.trim();
            let isFieldValid = true;

            if (!value) isFieldValid = false;
            
            if (input.type === 'email' && value && !isValidEmail(value)) isFieldValid = false;

            if (input.type === 'tel' && value && !isValidPhone(value)) isFieldValid = false;

            if (!isFieldValid) {
                setError(input, true);
                isFormValid = false;
            } else {
                setError(input, false);
            }
        });

        if (isFormValid) {
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Formulário enviado com sucesso!');
                form.reset();
                selectInput.classList.add('empty');
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1000);
        }
    });
});