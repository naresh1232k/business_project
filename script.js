let hamberger = document.querySelector('.hamberger .ham4'); 
let menulinks = document.querySelector('.ul-links');  

hamberger.addEventListener("click",()=>{
  menulinks.classList.toggle("active"); 
  hamberger.classList.toggle("active");
});



