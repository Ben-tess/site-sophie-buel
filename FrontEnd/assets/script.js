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
        }
        filterWorks(works)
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
        filterBar.appendChild(btnAllElement);
        filterBar.appendChild(btnObjectElement);
        filterBar.appendChild(btnAppartElement);
        filterBar.appendChild(btnHotelElement);
        //attachListenersToFiltersButtons()
}

function displayWorks(works) {
    const gallery = document.querySelector('.gallery');
    gallery.innerHTML = ''
    let work, figureElement, imageElement, titleElement;
    
    for (let i = 0; i < works.length; i++) {
        work                   = works[i];
        figureElement          = document.createElement('figure');
        imageElement           = document.createElement('img');
        imageElement.src       = work.imageUrl;
        imageElement.alt       = work.title;
        titleElement           = document.createElement('figcaption');  
        titleElement.innerText = work.title;
        figureElement.appendChild(imageElement);
        figureElement.appendChild(titleElement);
        gallery.appendChild(figureElement);
    }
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

// Avec dans HTML <button onclick="filterWorks('Appartements')" />
/*function filterWorks(category) {
    displayWorks(works.filter(work => {
        return (work.category.name === category) || (category === 'Tous');
    }))
}*/

getWorks();