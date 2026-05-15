const form      = document.querySelector('#login-form form');
const errorText = document.getElementById('error');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Récupérer les valeurs
    const email    = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
    // 2. Envoyer à l'API
        const response = await fetch('http://localhost:5678/api/users/login', {
            method : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body   : JSON.stringify({
                email   : email,
                password: password,
            }),
        });

        // 3. Lire la réponse
        const data = await response.json();

        // 4. Gérer l'erreur
        if (!response.ok) {
            throw new Error(data.message || 'Error');
        }

        // 5. Stocker le token
        window.localStorage.setItem('token', data.token);

        // 6. Redirection
        window.location.href = 'http://127.0.0.1:5500/FrontEnd/index.html';

    } catch (error) {
        errorText.textContent = "L'E-mail ou le Mot de passe est incorrect";
    }
});