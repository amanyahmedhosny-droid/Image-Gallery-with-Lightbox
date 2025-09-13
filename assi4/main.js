var closebtn = document.querySelector("#close");
var prevbtn = document.querySelector("#prev");
var nextbtn = document.querySelector("#next");
var boxContainer = document.querySelector("#boxContainer");
var boxItem = document.querySelector("#boxItem");

var imgsArray = Array.from(document.querySelectorAll(".row img"));
var currentImage = 0;


for (var i = 0; i < imgsArray.length; i++) { 
  imgsArray[i].addEventListener("click", function (e) {
    boxContainer.style.display = "flex";
    currentImage = imgsArray.indexOf(e.target);
    boxItem.style.backgroundImage = `url(${e.target.src})`; 
  });
}


function prev() {
  currentImage--;
  if (currentImage < 0) {
    currentImage = imgsArray.length - 1;
  }
  var imgSrc = imgsArray[currentImage].getAttribute("src");
  boxItem.style.backgroundImage = `url(${imgSrc})`;
}
prevbtn.addEventListener("click", prev);


function next() {
  currentImage++;
  if (currentImage == imgsArray.length) {
    currentImage = 0;
  }
  var imgSrc = imgsArray[currentImage].getAttribute("src");
  boxItem.style.backgroundImage = `url(${imgSrc})`;
}
nextbtn.addEventListener("click", next);

closebtn.addEventListener("click", function(){
  boxContainer.style.display = "none";
});