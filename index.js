/*******************************
  SLIDER
********************************/
const slideBox = document.getElementById('slideBox');
const topLayer = document.querySelector('.topLayer');

function slideSignup() {
    slideBox.style.marginLeft = "0%";
    topLayer.style.left = "0%";
}

function slideLogin() {
    if (window.matchMedia("(max-width: 768px)").matches) {
        slideBox.style.marginLeft = "0%";
    } else {
        slideBox.style.marginLeft = "50%";
    }
    topLayer.style.left = "-100%";
}

window.addEventListener("load", slideLogin);


/*******************************
  FIREBASE: SIGNUP
********************************/

document.getElementById("signupForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const username = document.getElementById("username-signup").value;
    const email = document.getElementById("email-signup").value;
    const password = document.getElementById("password-signup").value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Save username in Firestore
        await setDoc(doc(db, "users", user.uid), {
            username: username,
            email: email
        });

        alert("Signup Successful!");
        slideLogin();

    } catch (error) {
        alert(error.message);
    }
});


/*******************************
  FIREBASE: LOGIN
********************************/

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email-login").value;
    const password = document.getElementById("password-login").value;

    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Login Successful!");
            window.location.href = "home.html";
        })
        .catch((error) => {
            alert(error.message);
        });
});
