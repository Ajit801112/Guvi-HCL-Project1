document.addEventListener('DOMContentLoaded', () => {
    const formContainer = document.querySelector('.form-container');
    const registrationForm = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');

    
    setTimeout(() => {
        formContainer.classList.add('loaded');
    }, 100); 
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        console.log('Form submitted!');
        const formData = new FormData(registrationForm);
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }

        formContainer.style.overflow = 'hidden'; 
        registrationForm.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
        registrationForm.style.opacity = '0';
        registrationForm.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            registrationForm.style.display = 'none'; 
            const currentFormHeight = formContainer.offsetHeight;
            formContainer.style.height = `${currentFormHeight}px`; 
            formContainer.style.transition = 'height 0.7s ease-out, background-color 0.5s ease-out';
            const targetSuccessHeight = successMessage.offsetHeight + 80;
            formContainer.style.height = `${Math.max(targetSuccessHeight, 150)}px`; 
            successMessage.classList.add('show');
            formContainer.style.backgroundColor = 'rgba(161, 173, 164, 0.9)'; 
        }, 500); 
    });
});