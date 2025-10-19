document.addEventListener('DOMContentLoaded', () => {

    // 1. Funcionalidad para cambiar el tema
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
    });

    // 2. Funcionalidad del formulario de contacto
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (event) => {
        // Previene que la página se recargue al enviar el formulario
        event.preventDefault(); 
        
        const nombre = document.getElementById('nombre').value;
        const correo = document.getElementById('correo').value;

        // Muestra la alerta simulada como pide la práctica
        alert(`¡Gracias por contactarnos, ${nombre}!\nEnviaremos una respuesta a: ${correo}`);

        // Opcional: Limpia el formulario después de enviarlo
        contactForm.reset();
    });

});