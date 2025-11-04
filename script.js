let hamberger = document.querySelector('.hamberger .ham4'); 
let menulinks = document.querySelector('.ul-links');  

hamberger.addEventListener("click",()=>{
  menulinks.classList.toggle("active"); 
  hamberger.classList.toggle("active");
});



  window.addEventListener("load", function() {
    document.querySelector("#home").classList.add("loaded");
  });

  


myform.addEventListener('submit', (e) => {

    const myform = document.getElementById('myForm');

    const names = document.getElementById('name');
     const phone = document.getElementById('phone');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const phonenoError = document.getElementById('phonenoError');
    const emailError = document.getElementById('emailError');
     const messageError = document.getElementById('messageError');

  let valid = true;

  if (names.value.trim() === '') {
    nameError.textContent = 'Name is required';
    valid = false;
  } else {
    nameError.textContent = '';
  }


if (phone.value.trim() === '') {
    phonenoError.textContent = 'Phone number is required';
    valid = false;
} else if (!/^\d{1,10}$/.test(phone.value.trim())) {
    phonenoError.textContent = 'Phone number must be at most 10 digits';
    valid = false;
} else {
    phonenoError.textContent = '';
}


  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    emailError.textContent = 'Enter a valid email';
    valid = false;
  } else {
    emailError.textContent = '';
  }

if (message.value.trim() === '') {
    messageError.textContent = 'Message is required';
    valid = false;
} else if (message.value.length > 50) {  // limit to 50 characters
    messageError.textContent = 'Message cannot exceed 50 characters';
    valid = false;
} else {
    messageError.textContent = '';
}


   if (!valid) {
    e.preventDefault();
  } else {
    alert("Form submitted successfully!");
    form.submit(); // uncomment if you want real submit
  }

});
