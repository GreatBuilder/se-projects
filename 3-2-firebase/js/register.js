// This JS file is for registering a new app user ---------------------------//

// ----------------- Firebase Setup & Initialization ------------------------//
// Import the functions you need from the SDKs you need
import { initializeApp } 
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth, createUserWithEmailAndPassword } 
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getDatabase, ref, set } 
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAEm2iA0Nv6d559VnGf4y4NrfN5Iz3DkjA",
  authDomain: "se-321-firebase-demo-347b7.firebaseapp.com",
  databaseURL: "https://se-321-firebase-demo-347b7-default-rtdb.firebaseio.com",
  projectId: "se-321-firebase-demo-347b7",
  storageBucket: "se-321-firebase-demo-347b7.firebasestorage.app",
  messagingSenderId: "599973201477",
  appId: "1:599973201477:web:e3cf7c6133ae1c6924852c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth();

// Return instance of database
const db = getDatabase(app);

// ---------------- Register New Uswer --------------------------------//
document.getElementById('submitData').onclick = function (){
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("userEmail").value;

  // Firebase requires a password of at least 6 characters
  const password = document.getElementById('userPass').value;

  // Validate the user inputs
  if(!validation(firstName, lastName, email, password))
  {
    return;
  }

  // Create new app user using email/password auth
  createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // User account created successfully
    const user = userCredential.user;

    // Add user account information to the realtime database
    // "Set" create a new reference or completely replace an existing one
    // Each new user will be placed under the 'users' node 
    set(ref(db, 'users/' + user.uid + '/accountInfo'), {
      uid: user.uid,   // Save user UID for home.js script
      email: email,
      firstname: firstName,
      lastname: lastName
    })
    .then(() => {
      // Data saved successfully
      alert('User created successfully!');
      // window.location="signIn.html"  // Redirect the broswer to the Sign In page after account creation
    })
    .catch((error) => {
      // The data was not saved successfully
      alert(error);
    })
  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
  })
}


// --------------- Check for null, empty ("") or all spaces only ------------//
function isEmptyorSpaces(str){
  return str === null || str.match(/^ *$/) !== null
}

// ---------------------- Validate Registration Data -----------------------//
function validation(firstName, lastName, email, password)
{
  let fNameRegex = /^[a-zA-Z]+$/;
  let lNameRegex = /^[a-zA-Z]+$/;
  let emailRegex = /^[a-zA-Z0-9]+@ctemc\.org$/;

  if(isEmptyorSpaces(firstName) || isEmptyorSpaces(lastName)
  || isEmptyorSpaces(email) || isEmptyorSpaces(password))
  {
    alert("Please complete all fields.");
    return false;
  }
  if(!fNameRegex.test(firstName))
  {
    alert("The first name should only contain letters.");
    return false;
  }
  if(!lNameRegex.test(lastName))
  {
    alert("The last name should only contain letters.");
    return false;
  }if(!emailRegex.test(email))
  {
    alert("The email should only contain numbers, letters, and @ctemc.org.");
    return false;
  }
  return true;
}