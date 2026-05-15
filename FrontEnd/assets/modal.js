const modal = null;

async function getWorksModal() {
    const works = await fetchAPI('works');
    if (works) {
        displayWorksModal(works)
    }
}

async function getCategories() {
    return await fetchAPI('categories');
}

async function categoryForm(selectElement) {
    const categories = await getCategories();
    if (!categories) return;
    
    categories.forEach(category => {
        const optionElement = document.createElement('option');
        optionElement.value = category.id;
        optionElement.textContent = category.name;
        selectElement.appendChild(optionElement);        
    });
    return selectElement;
}

async function deleteWork(id) {
    await fetch(`http://localhost:5678/api/works/${id}`, {
        method: 'DELETE', 
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
}

async function postNewWork() {
    const titleInput = document.getElementById('add-work-title');
    const imageInput = document.getElementById('add-photo-file');
    
    if (!imageInput || !imageInput.files || imageInput.files.length === 0) {
        alert('Ajoutez une image');
        return
    }
    if (!titleInput.value) {
        alert('Ajoutez un titre');
        return
    }
    const form = document.getElementById('add-work-form');
    const formData = new FormData(form)
    const response = await fetch('http://localhost:5678/api/works', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: formData
    });
    addWorkToDOM(await response.json())
    document.getElementById('arrow-modal').click();
};

function addWorkToDOM(work) {
    document.querySelector('.gallery').appendChild(createWorkElement(work));
    document.getElementById('gallery-modal').appendChild(createWorkModal(work));
};

document.addEventListener('DOMContentLoaded', () => {
    if (!token) {
        return
    }
    document.getElementById('modifier').addEventListener('click', openModal);
    document.getElementById('button-close-modal')
        .addEventListener('click', closeModal);
    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target.id === 'modal') {
            closeModal(e);
        }
    });
});

const openModal = function (e) {
    e.preventDefault();
    const target         = document.querySelector(e.target.dataset.target);
    target.style.display = null;
    target.removeAttribute('aria-hidden');
    target.removeAttribute('aria-toggle-modal');
    target.setAttribute('aria-modal', 'true');
    document.getElementById('gallery-modal').innerHTML = '';
    getWorksModal();
};

const closeModal = function (e) {
    e.preventDefault();
    const target = document.getElementById('modal');
    const addWorkModal = document.getElementById('add-work-modal');

    target.setAttribute('aria-hidden', 'true');
    target.setAttribute('aria-toggle-modal', 'false');
    target.setAttribute('aria-modal', 'false');

    window.setTimeout(() => {
        target.style.display = 'none';
            if (addWorkModal) {
        addWorkModal.remove();
        }
        const arrowModal = document.getElementById('arrow-modal');
        if (arrowModal) {
            arrowModal.remove();
        }
        document.getElementById('gallery-modal').classList.remove('toggle-modal');
        document.getElementById('title-modal').innerText = 'Galerie photo';
    },  500);
};

window.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' || e.key === 'Esc') {
        closeModal(e);
    }
});

function displayWorksModal(works) {
    const galleryModal = document.getElementById('gallery-modal');
    galleryModal.innerHTML = '';

    for (let i = 0; i < works.length; i++) {
        galleryModal.appendChild(createWorkModal(works[i]));
    }

    // button add work
    if (!document.getElementById('button-add-work')) {
        let addWorkButton   = document.createElement('input');
        addWorkButton.id    = 'button-add-work';
        addWorkButton.type  = 'submit';
        addWorkButton.value = 'Ajouter une photo'
        addWorkButton.addEventListener('click', async (e) => {
            displayNewWorkForm();
        });
        document.querySelector('.modal-wrapper').appendChild(addWorkButton);
    }
}

function createWorkModal(work) {
    let figureElement, imageElement, titleElement, iconElement;

        figureElement          = document.createElement('figure');
        figureElement.id       = 'modal-work-' + work.id;
        imageElement           = document.createElement('img');
        imageElement.src       = work.imageUrl;
        imageElement.alt       = work.title;
        iconElement            = document.createElement('button');
        iconElement.className  = 'trash-button';
        iconElement.addEventListener('click', (e) => {
            const id = e.currentTarget.parentElement.id
                .replace('modal-work-', '');
            document.getElementById('modal-work-' + id).remove();
            document.getElementById('work-' + id).remove();
            deleteWork(id);
        });
        figureElement.appendChild(imageElement);
        figureElement.prepend(iconElement);
        return figureElement;
};

async function displayNewWorkForm() {
    const addWork = document.querySelector('.modal-wrapper');

    let hideWorksModal, changeTitle, deleteAddWorkButton, validateWorkButton,
    arrowModal, divModalAdd, figureElement, divFigureElement, iconElement,
    buttonAddElement, styleButtonAddElement, textElement, formElement,
    labelTitle, inputTitle, labelCategory, inputCategories;

    hideWorksModal           = document.querySelector('#gallery-modal');
    hideWorksModal.classList.toggle('toggle-modal');
    changeTitle              = document.getElementById('title-modal');
    changeTitle.innerText    = 'Ajout photo';
    arrowModal               = document.createElement('button');
    arrowModal.id            = 'arrow-modal';
    arrowModal.addEventListener('click', () => {
        hideWorksModal.classList.toggle('toggle-modal');
        document.getElementById('add-work-modal').remove()
        arrowModal.classList.toggle('toggle-modal');
        changeTitle.innerText = 'Galerie photo';
        validateWorkButton.remove();
    })
    divModalAdd             = document.createElement('div');
    divModalAdd.id          = 'add-work-modal';
    figureElement           = document.createElement('figure');
    figureElement.id        = 'add-work-figure';
    divFigureElement        = document.createElement('div');
    divFigureElement.id     = 'div-figure-element';
    iconElement             = document.createElement('p');
    iconElement.id          = 'blank-icon';
    buttonAddElement        = document.createElement('input');
    buttonAddElement.type   = 'file';
    buttonAddElement.accept = 'image/*';
    buttonAddElement.id     = 'add-photo-file';
    buttonAddElement.name   = 'image';
    buttonAddElement.style.display = 'none';
    buttonAddElement.addEventListener('change', (e) => {
        const file          = e.target.files[0];
        if (!file) return;
        figureElement.style.display = 'none';
        const imageFileURL  = URL.createObjectURL(file)
        const imageFile     = document.createElement('img');
        imageFile.src       = imageFileURL;
        imageFile.id        = 'display-image-file';
        divFigureElement.appendChild(imageFile);
        validateWorkButton.style.backgroundColor = '#1D6154';
    });
    styleButtonAddElement       = document.createElement('input');
    styleButtonAddElement.type  = 'button'; 
    styleButtonAddElement.id    = 'add-photo-button';
    styleButtonAddElement.value = '+ Ajouter photo';
    styleButtonAddElement.addEventListener('click', () => {
        buttonAddElement.click();
    });
    textElement                = document.createElement('p');
    textElement.id             = 'add-work-figure-text';
    textElement.innerText      = 'jpg, png : 4mo max';
    formElement                = document.createElement('form');
    formElement.id             = 'add-work-form';
    formElement.className      = 'add-work-form';
    formElement.action         = '';
    formElement.method         = 'post';
    labelTitle                 = document.createElement('label');
    labelTitle.innerText       = 'Titre';
    labelTitle.htmlFor         = 'add-work-title';
    inputTitle                 = document.createElement('input');
    inputTitle.type            = 'text';
    inputTitle.name            = 'title'
    inputTitle.id              = 'add-work-title';
    labelCategory              = document.createElement('label');
    labelCategory.innerText    = 'Catégorie';
    labelCategory.htmlFor      = 'add-work-categories';
    inputCategories            = document.createElement('select');
    inputCategories.id         = 'add-work-categories';
    inputCategories.name       = 'category'
    validateWorkButton         = document.createElement('input');
    validateWorkButton.type    = 'submit';
    validateWorkButton.value   = 'Valider';
    validateWorkButton.id      = 'validate-work-button';
    validateWorkButton.style.backgroundColor = '#A7A7A7'
    

    addWork.append(arrowModal, divModalAdd, formElement);
    divModalAdd.append(formElement);
    divFigureElement.appendChild(figureElement);
    figureElement.append(
        iconElement, buttonAddElement, styleButtonAddElement, textElement
    );
    inputCategories = await categoryForm(inputCategories);
    formElement.addEventListener('submit', (e) => {
        e.preventDefault();
        postNewWork();
    })
    divFigureElement.appendChild(figureElement);
    formElement.append(divFigureElement, labelTitle, inputTitle,
    labelCategory, inputCategories, validateWorkButton);
};