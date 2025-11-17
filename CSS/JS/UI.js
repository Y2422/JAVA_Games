"use strict";



let response=[];
let sectionOne= document.querySelector('.sectionOne');
let sectionTwo= document.querySelector('.sectionTwo');
let loadingPage = document.getElementById('pageLoading');

export async function getGames(){
  
    try {
       loadingPage.classList.remove('d-none')
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '41b22793f0msh283531f8b444a68p15eb11jsn7de1f42e1703',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};


    const gamesApi= await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games`, options)
    response= await gamesApi.json();
    console.log(response)
	displayGames()
    loadingPage.classList.add('d-none')


} catch (error) {
	console.error(error);
}


}
getGames()

function displayGames(){
	let cartona="";
	for(let i= 0; i< response.length; i++){
		cartona += `
		<div class="col-3 " >
                        <div class="card active p-3 border border-1 border-dark h-100 bg-transparent "  >
                            <img src="${response[i].thumbnail}" class="card-img-top w-100  d-block "  alt="...">
                            <div class="card-body mt-4 ">
                            <div class="first d-flex justify-content-between">
                                <h5 class="card-title text-white">${response[i].title.split(' ').splice(0,3).join(' ')}</h5>
                                <button class="btn btn-primary text-white " onclick= " gameDetails(${response[i].id}) ">free</button>

                             </div>   
                                <p class="card-text text-center text-secondary"> ${response[i].short_description.split(' ').splice(0, 16).join(' ')} </p>
                            </div>
                            <div class="card-footer text-white d-flex justify-content-between ">
                                <button class="btn btn-secondary text-white" onclick= " gameDetails(${response[i].id}) ">${response[i].genre}</button>
                                <button class="btn btn-secondary text-white" onclick= " gameDetails(${response[i].id}) ">${response[i].platform}</button>
                       
                            </div>
                        </div>
        </div> `
	}
	document.getElementById('insideRow').innerHTML = cartona  
}



