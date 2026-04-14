async function fetchAPI(route) {
    route = 'http://localhost:5678/api/' + route
    try {
        const reponse = await fetch(route);
        if (!reponse.ok) {
            throw new Error(`Statut de réponse : ${reponse.status}`);
        }

        const resultat = await reponse.json();
        return resultat;
    } catch (error) {
        console.error(error.message);
    }
}

async function getWorks() {
    const works = await fetchAPI('works');
    if (works) {
        displayWorks(works)
    }
}

function displayWorks(works) {
    const gallery = document.querySelector('.gallery');
    let work, figureElement, imageElement, titleElement;
    
    for (let i = 0; i < works.length; i++) {
        work                   = works[i];
        figureElement          = document.createElement('figure');
        imageElement           = document.createElement('img');
        imageElement.src       = work.imageUrl;
        imageElement.alt       = work.title
        titleElement           = document.createElement('figcaption');  
        titleElement.innerText = work.title;
        figureElement.appendChild(imageElement);
        figureElement.appendChild(titleElement);
        gallery.appendChild(figureElement);
    }
}

getWorks();