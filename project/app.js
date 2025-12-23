

const observer = new IntersectionObserver((entries) => { 
    entries.forEach((entry) => {
        console.log(entry);
        if(entry.isIntersecting) { 
            entry.target.classList.add('show');
        } else { 
            entry.target.classList.add('show');
        }
    });
}); 

const hiddenelm = document.querySelectorAll('.hidden'); 
hiddenelm.forEach((el) => observer.observe(el));


const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let interval1 = null;

document.querySelector("h5").onmouseover = event => {  
    let iteration = 0;
    clearInterval(interval1);
    
    interval1 = setInterval(() => {
      event.target.innerText = event.target.innerText
        .split("")
        .map((letter, index) => {
          if(index < iteration) {
            return event.target.dataset.value[index];
          }
        
          return letters[Math.floor(Math.random() * 26)]
        })
        .join("");
      
      if(iteration >= event.target.dataset.value.length){ 
        clearInterval(interval1);
      }
      
      iteration += 1 / 3;
    }, 30);
  } 

 

let interval2 = null;

document.querySelector("h4").onmouseover = event => {  
    let iteration = 0;
    clearInterval(interval2);
    
    interval2 = setInterval(() => {
      event.target.innerText = event.target.innerText
        .split("")
        .map((letter, index) => {
          if(index < iteration) {
            return event.target.dataset.value[index];
          }
        
          return letters[Math.floor(Math.random() * 26)]
        })
        .join("");
      
      if(iteration >= event.target.dataset.value.length){ 
        clearInterval(interval2);
      }
      
      iteration += 1 / 3;
    }, 30);
  }


let interval3 = null;

document.querySelector("h3").onmouseover = event => {  
    let iteration = 0;
    clearInterval(interval3);
    
    interval3 = setInterval(() => {
      event.target.innerText = event.target.innerText
        .split("")
        .map((letter, index) => {
          if(index < iteration) {
            return event.target.dataset.value[index];
          }
        
          return letters[Math.floor(Math.random() * 26)]
        })
        .join("");
      
      if(iteration >= event.target.dataset.value.length){ 
        clearInterval(interval3);
      }
      
      iteration += 1 / 3;
    }, 30);
  }

function submitForm() {

// Specify the API endpoint for user data
const apiUrl = 'http://localhost:9017/hi';
var elm = document.getElementById("uio");
// Make a GET request using the Fetch API
fetch(apiUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    alert(response.text()); 
    elm.text = response.text(); 
    elm.value = response.text(); 
    
  })
  .then(userData => {
    // Process the retrieved user data
    console.log('User Data:', userData);
  })
  .catch(error => {
    console.error('Error:', error);
  });
}
async function displayFileContentsAsync() {
  try {
    var elm = document.getElementById("title");
    const response = await fetch('http://localhost:9017/hi');
    const text = await response.text();
    alert(text); 
    elm.textContent = await text; 
    elm.text = await text; 
    elm.value = await text; 
  } catch (error) {
    console.error(error);
  }
}  
async function Create_account() {
  var username = document.getElementById("Enter_UserName"); 
  var job = document.getElementById("Enter_Job");
  var location = document.getElementById("Enter_Location");
  var gmail = document.getElementById("Enter_gmail");
  var image_url = document.getElementById("Enter_File_Image");
  var user_text =  username.value; 
  var job_text =  job.value;
  var location_text =  location.value;
  var gmail_text =  gmail.value;
  var image_url_text =  image_url.value;
  // Specify the API endpoint for user data
  const apiUrl = 'http://localhost:9017/My_user';
  // Make a GET request using the Fetch API 
  fetch(apiUrl, { method: 'POST',headers: {'Content-Type': 'application/json'}, body: JSON.stringify({  
  "username" : user_text, 
  "location" : location_text, 
  "job" : job_text , 
  "gmail" : gmail_text, 
  "image_url" : image_url_text})})
 .then(response => {
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  //alert(response.text()); 
  })
 .then(data => {
    // Handle the response from the backend
   alert("account have been created")
 })
 .catch(error => {
    console.error('Error:', error);
  });
}

async function Log_in() {
  
    var elm = document.getElementById("Your_UserName");
    var text =  elm.value; 
    var usernametitle_elm = document.getElementById("usernametitle");
    var job_elm = document.getElementById("prf");
    var location_elm = document.getElementById("location");
    var email_elm = document.getElementById("email"); 
    var About_elm =  document.getElementById("About"); 
    var Experience_elm = document.getElementById("Experience"); 
    var image_elm = document.getElementById("myimage"); 
    apiUrl = "http://localhost:9017/My_user?username=" + text; 
    fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      // Process the retrieved user data
      var username = data.username; 
      var location = data.location; 
      var job = data.job;
      var gmail = data.gmail; 
      var about = data.about; 
      var exp = data.experience;  
      var image = data.image_url; 
      //alert("myusername is:- " + username + "location is:- " + location + "job is:- " + job + "gmail is:- " + gmail);
      usernametitle_elm.textContent = username; 
      usernametitle_elm.innerHTML = username;
      job_elm.textContent = job ; 
      location_elm.textContent = location; 
      email_elm.textContent = gmail; 
      About_elm.textContent = about; 
      Experience_elm.textContent = exp; 
      image_elm.src = image; 

    })
    .catch(error => {
      console.error('Error:', error);
    });
  }
    
  async function edit_about() {
    var usernametitle_elm = document.getElementById("usernametitle");
    var job_elm = document.getElementById("prf");
    var location_elm = document.getElementById("location");
    var email_elm = document.getElementById("email"); 
    var About_elm =  document.getElementById("write_about"); 
    var About_edit_elm =  document.getElementById("About"); 
    var user_text =  usernametitle_elm.textContent; 
    var job_text =  job_elm.textContent;
    var location_text =  location_elm.textContent; 
    var gmail_text =  email_elm.textContent;
    var About_text = About_elm.value; ; 

    check_guest_text4 = usernametitle_elm.innerHTML; 
    if(check_guest_text4 == "Guest" ) { 
      alert("hi , you can write here but your data will not be saved , an order to save your data create account and log in :) ")
    } else { 
      About_edit_elm.textContent = About_text ; 
    // Specify the API endpoint for user data
    const apiUrl = 'http://localhost:9017/My_user/about';
    // Make a GET request using the Fetch API 
    fetch(apiUrl, { method: 'POST',headers: {'Content-Type': 'application/json'}, body: JSON.stringify({  
    "username" : user_text, 
    "location" : location_text, 
    "job" : job_text , 
    "gmail" : gmail_text, 
    "about" : About_text })})
   .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    })
   .then(data => {
      // Handle the response from the backend
   })
   .catch(error => {
      console.error('Error:', error);
    });
  }
}
  async function edit_exp() {
    var usernametitle_elm = document.getElementById("usernametitle");
    var job_elm = document.getElementById("prf");
    var location_elm = document.getElementById("location");
    var email_elm = document.getElementById("email"); 
    var exp_elm =  document.getElementById("write_exp"); 
    var exp_edit_elm =  document.getElementById("Experience"); 
    var user_text =  usernametitle_elm.textContent; 
    var job_text =  job_elm.textContent;
    var location_text =  location_elm.textContent; 
    var gmail_text =  email_elm.textContent;
    var exp_text = exp_elm.value; 


    check_guest_text4 = usernametitle_elm.innerHTML; 
    if(check_guest_text4 == "Guest" ) { 
      alert("hi , you can write here but your data will not be saved , an order to save your data create account and log in :) ")
    } else { 
      exp_edit_elm.textContent = exp_text 
    // Specify the API endpoint for user data
    const apiUrl = 'http://localhost:9017/My_user/exp';
    // Make a GET request using the Fetch API 
    fetch(apiUrl, { method: 'POST',headers: {'Content-Type': 'application/json'}, body: JSON.stringify({  
    "username" : user_text, 
    "location" : location_text, 
    "job" : job_text , 
    "gmail" : gmail_text, 
    "experience" : exp_text })})
   .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    })
   .then(data => {
      // Handle the response from the backend
   })
   .catch(error => {
      console.error('Error:', error);
    });
  }
}
  

 