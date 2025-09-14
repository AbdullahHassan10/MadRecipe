


let space=document.getElementById('data')
let exampleModalLabel=document.getElementById('exampleModalLabel');
let modalBody=document.getElementById('modal')
let helpBtn=document.getElementById('helpBtn');
let searchWords=document.getElementById('searchWords');
let input1=document.getElementById('input1');
let error=document.getElementById('error');

const items = [
  "carrot", "broccoli", "asparagus", "cauliflower", "corn", "cucumber", "green pepper",
  "lettuce", "mushrooms", "onion", "potato", "pumpkin", "red pepper", "tomato", "beetroot",
  "brussel sprouts", "peas", "zucchini", "radish", "sweet potato", "artichoke", "leek", "cabbage",
  "celery", "chili", "garlic", "basil", "coriander", "parsley", "dill", "rosemary", "oregano",
  "cinnamon", "saffron", "green bean", "bean", "chickpea", "lentil", "apple", "apricot", "avocado",
  "banana", "blackberry", "blackcurrant", "blueberry", "boysenberry", "cherry", "coconut", "fig",
  "grape", "grapefruit", "kiwifruit", "lemon", "lime", "lychee", "mandarin", "mango", "melon",
  "nectarine", "orange", "papaya", "passion fruit", "peach", "pear", "pineapple", "plum",
  "pomegranate", "quince", "raspberry", "strawberry", "watermelon", "salad", "pizza", "pasta",
  "popcorn", "lobster", "steak", "bbq", "pudding", "hamburger", "pie", "cake", "sausage", "tacos",
  "kebab", "poutine", "seafood", "chips", "fries", "masala", "paella", "som tam", "chicken", "toast",
  "marzipan", "tofu", "ketchup", "hummus", "chili", "maple syrup", "parma ham", "fajitas", "champ",
  "lasagna", "poke", "chocolate", "croissant", "arepas", "bunny chow", "pierogi", "donuts", "rendang",
  "sushi", "ice cream", "duck", "curry", "beef", "goat", "lamb", "turkey", "pork", "fish", "crab",
  "bacon", "ham", "pepperoni", "salami", "ribs"
];



let allRecipes=[];
async function getAllRecipes(item){
let res=await fetch(`https://forkify-api.herokuapp.com/api/search?q=${item}`);
let data=await res.json();
// console.log(data.recipes);
allRecipes=data.recipes;
displayAllRecipes();
}
getAllRecipes("pasta");

function displayAllRecipes(){
     let BoxForAll='';
     for(let i=0; i<allRecipes.length; i++){
        BoxForAll+=`
          <div class="p-5 col-lg-3 col-md-6 col-sm-12">
      <div class="text-center cards">
         <img src="${allRecipes[i].image_url}" alt="${allRecipes[i].title}" onclick="getSingleRecipe(${allRecipes[i].recipe_id})" data-bs-toggle="modal" data-bs-target="#exampleModal">
         <h3 class="mt-3">${allRecipes[i].title}"</h3>
      </div>
  </div>`
     }
     space.innerHTML=BoxForAll;
}

let singleRecipe={};
async function getSingleRecipe(id){
let res=await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`);
let data=await res.json();
console.log(data.recipe);
singleRecipe=data.recipe;
displaySingleRecipe();
}

function displaySingleRecipe(){
    document.getElementById('exampleModalLabel').innerHTML=singleRecipe.title;

    let ing='';
    for(let i=0; i<singleRecipe.ingredients.length; i++){
        ing+=`
        <li>${singleRecipe.ingredients[i]}</li>
        `
    }

    let recipeBox='';
    recipeBox=`
    <img src="${singleRecipe.image_url}" alt="" class="w-50 h-75 m-auto">
<title>${singleRecipe.title}</title>
<ul>${ing}</ul>
    `
modalBody.innerHTML=recipeBox;
helpBtn.innerHTML=`<a href="${singleRecipe.source_url}" class="text-dark" target="_blank">Help</a>`
}


function itemSearch(word){
console.log("aya haga");
    let box="";
    for(let i=0; i<items.length; i++){
        if(items[i].includes(word)){
            box+=`<li onclick="getAllRecipes('${items[i]}')">${items[i].replace(word,`<span class="span">${word}</span>`)}</li>`
        }
    }
    searchWords.innerHTML=box;
    if(box.length==0){
error.classList.remove('d-none');
    }
    else{
        searchWords.classList.remove('d-none');
         error.classList.add('d-none');
    }
    if(input1.value==""){
                searchWords.classList.add('d-none');
                error.classList.add('d-none');
    }
}
input1.addEventListener('keyup',()=>{
    let searchWord=input1.value.toLowerCase();
    itemSearch(searchWord);
})

