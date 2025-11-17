"use strict";

let sectionOne= document.getElementById('sectionOne');
let sectionTwo= document.getElementById('sectionTwo');
let details = document.getElementById('allDetails');

export async function gameDetails(id){

const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '41b22793f0msh283531f8b444a68p15eb11jsn7de1f42e1703',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};
try {
    loadingPage.classList.remove('d-none')

    const detailsApi = await fetch( `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`, options ) 

    let detailsResponse= await detailsApi.json();

        details.innerHTML = `
        <div class="col-4">
                    <img src= "${detailsResponse[i].thumbnail}" alt="">
                </div>
                <div class="description">
                    <h2>${detailsResponse[i].title}</h2>
                    <h4>category</h4>
                    <h4>Platform</h4>
                    <h4>status: ${detailsResponse[i].status}</h4>
                    <p>${detailsResponse[i].description}</p>
                    <button class="btn-outline-warning">show game</button>

                </div>
        `
    sectionOne.classList.add('d-none')
    sectionTwo.classList.remove('d-none')
    loadingPage.classList.add('d-none')

    console.log(detailsResponse)
    

} catch (error) {
	console.error(error);
} 

}




