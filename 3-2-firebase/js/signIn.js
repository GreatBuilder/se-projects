// ----------------- User Sign-In Page --------------------------------------//

// ----------------- Firebase Setup & Initialization ------------------------//
// Import the functions you need from the SDKs you need
import { initializeApp } 
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth, signInWithEmailAndPassword } 
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getDatabase, ref, update, get } 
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

// ---------------------- Sign-In User ---------------------------------------//
document.getElementById('signIn').onclick = function(){
    // Get user's email and password for sign in
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    console.log(email, password);

    // Attempt to sign user in
    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        // Store the user credential and the user ID
        const user = userCredential.user;

        // Log sign-in date in the database
        // Update will only add the last login info and won't overwrite anything else
        let logDate = new Date();
        update(ref(db, 'users/' + user.uid + '/accountInfo'), {
            last_login: logDate
        })
        .then(() => {
            alert('User signed in successfully!')

            // Get a snapshot of all of the user information (including uid) that will be passed
            // to the login() function and stored in session or local storage
            // snapshot - copy of a system's state at a specific point in time
            get(ref(db, 'users/' + user.uid + '/accountInfo'))
            .then((snapshot) => {
                if(snapshot.exists())
                {
                    console.log(snapshot.val());
                    logIn(snapshot.val());
                } else
                {
                    console.log("User does not exist.");
                }
            })
            .catch((error) => {
                console.log(error);
            })
        })
        .catch((error) => {
            // Sign-in failed
            alert(error);
        })
    })
    .catch((error) => {
        const errorMessage = error.messsage;
        alert(errorMessage);
    })
}


// ---------------- Keep User Logged In ----------------------------------//
function logIn(user)
{
    let keepLoggedIn = document.getElementById('keepLoggedInSwitch').ariaChecked;

    // Session storage is temporary (only while the session is active)
    // Information saved as a string (must convert JS object to string)
    // Session strorage will be cleared with a signOut() function in home.js
    if(!keepLoggedIn)
    {
        sessionStorage.setItem('user', JSON.stringify(user));
        console.log(JSON.stringify(user));
        window.location="home.html"; // redirect to home.html
    }
    // Local storage is permament (unless you clear browsing data) and will keep you logged in
    // Local storage will be cleared with a signOut() function in home.js
    else{
        localStorage.setItem('keepLoggedIn', 'yes');
        localStorage.setItem('user', JSON.stringify(user));
        console.log('user', JSON.stringify(user));
        window.location = "home.html";
    }
}