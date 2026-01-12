let button = document.getElementById("button");
let article = document.getElementById("citation");

//button.addEventListener('click',function(){
//   console.log(click);
//});
  
button.addEventListener('click',function(){
    citation(article.innerHTML);
});

function citation(element){
    console.log(element);
}

function date(){
let dateNew = new Date()
console.long(dataNew.toString())

}