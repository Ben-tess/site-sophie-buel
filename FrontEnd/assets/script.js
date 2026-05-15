async function fetchAPI(route) {
    route = 'http://localhost:5678/api/' + route
    try {
        const response = await fetch(route);
        if (!response.ok) {
            throw new Error(`Statut de réponse : ${response.status}`);
        }

        const resultat = await response.json();
        return resultat;
    } catch (error) {
        console.error(error.message);
    }
}

async function getWorks() {
    const works = await fetchAPI('works');
    if (works) {
        displayWorks(works)
        if (!localStorage.getItem('token')) {
            displayFilters(works)
            filterWorks(works)
        }
    }
}

function displayFilters(works) {    
    const filterBar = document.querySelector('.filter-bar');
    let btnAllElement, btnObjectElement, btnAppartElement, btnHotelElement

        btnAllElement              = document.createElement('button');
        btnAllElement.id           = 'btn-all';
        btnAllElement.innerText    = 'Tous';
        btnObjectElement           = document.createElement('button');
        btnObjectElement.id        = 'btn-object'
        btnObjectElement.innerText = 'Objets';
        btnAppartElement           = document.createElement('button');
        btnAppartElement.id        = 'btn-appart'
        btnAppartElement.innerText = 'Appartements';
        btnHotelElement            = document.createElement('button');
        btnHotelElement.id         = 'btn-hotel'
        btnHotelElement.innerText  = 'Hotels & restaurants';
        filterBar.append(btnAllElement, 
            btnObjectElement, btnAppartElement, btnHotelElement);
}

function displayWorks(works) {
    const gallery = document.querySelector('.gallery');
    gallery.innerHTML = '' 
    
    for (let i = 0; i < works.length; i++) {
        gallery.appendChild(createWorkElement(works[i]));
    }
}

function createWorkElement(work) {
    let figureElement, imageElement, titleElement;

    figureElement          = document.createElement('figure');
    figureElement.id       = 'work-' + work.id;
    imageElement           = document.createElement('img');
    imageElement.src       = work.imageUrl;
    imageElement.alt       = work.title;
    titleElement           = document.createElement('figcaption');  
    titleElement.innerText = work.title;
    figureElement.appendChild(imageElement);
    figureElement.appendChild(titleElement);
    return figureElement;
}

function filterWorks(works) {
    let btnAll, btnObject, btnAppart, btnHotel;

    btnAll = document.querySelector('#btn-all')
        btnAll.addEventListener('click', function () { 
        displayWorks(works)
    });
    btnObject = document.querySelector('#btn-object')
        btnObject.addEventListener('click', function () {
        const filteredWorks = works.filter(function (work) {
           return work.category.name === 'Objets'
        }); 
        displayWorks(filteredWorks)
    });
    btnAppart = document.querySelector('#btn-appart')
        btnAppart.addEventListener('click', function () {
        const filteredWorks = works.filter(function (work) {
           return work.category.name === 'Appartements'
        }); 
        displayWorks(filteredWorks)
    });
    btnHotel = document.querySelector('#btn-hotel')
        btnHotel.addEventListener('click', function () {
        const filteredWorks = works.filter(function (work) {
           return work.category.name === 'Hotels & restaurants'
        }); 
        displayWorks(filteredWorks)
    });
}

getWorks();