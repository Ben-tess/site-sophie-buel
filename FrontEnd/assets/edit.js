const token = localStorage.getItem('token');
document.addEventListener("DOMContentLoaded", () => {

    if (token) {
        const editModeBar = document.querySelector('header');
        let bar           = document.createElement('p');           
            bar.id        = 'edit-page';
            bar.innerText = 'Mode édition';
            editModeBar.prepend(bar);

        const loginButton      = document.getElementById('login');
        loginButton.innerText  = 'logout';
        loginButton.href       = 'javascript:logout()';

        const btnModifier      = document.querySelector('#portfolio h2');
        let btn                = document.createElement('button');
            btn.id             = 'modifier';
            btn.dataset.target = '#modal';
            btn.innerText      = 'modifier';
            btnModifier.appendChild(btn);

        const hideFilterBar    = document.querySelector('.filter-bar');
        hideFilterBar.remove();
    }
});

function logout() {
    localStorage.removeItem('token');
    window.location.reload();
}