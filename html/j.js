/*
console.log("مرحباً بك في موقع جبران قسوة!");


document.addEventListener("DOMContentLoaded", function () {
   
    const title = document.querySelector("header h1");

    
    title.textContent = "مرحباً بك في صفحة جبران قسوة!";

         
    alert("أهلاً وسهلاً بك في الموقع!");
});


function greetUser(name) {
    console.log(`مرحباً يا ${name}! نتمنى لك تجربة ممتعة.`);
}



greetUser("زائر");


const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        console.log(`تم النقر على: ${event.target.textContent}`);
      
        event.preventDefault();
    });
});




window.addEventListener('DOMContentLoaded', () => {

    console.log("Welcome to the About Page of Jubran Qaswah");
});




document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector("form button");
  button.addEventListener("click", function (e) {

    e.preventDefault();

    const password = document.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = document.querySelectorAll('input[type="password"]')[1].value;

    if (password !== confirmPassword) {
      alert("كلمة المرور وتأكيدها غير متطابقتين!");
    } else {
      alert("تم التحقق من المعلومات بنجاح ✅");

     
    }

  });
});



document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please fill in both username and password.");
    } else {
      alert(`Welcome, ${username}!`);
      

    }
  });
});





document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll(".gallery img");

  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      alert(`You clicked on image #${index + 1}`);
    });
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const birthdate = document.getElementById("birthdate").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!username || !lastname || !birthdate || !password || !confirmPassword) {
      alert("❗ Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

   
    alert(`✅ Welcome ${username}! You have successfully signed up.`);

   
    form.reset();
  });
});

*/