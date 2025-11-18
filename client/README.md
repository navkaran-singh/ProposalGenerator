## Used firebase for google, email/pass sign ups.

It's inside client/src/firebase.js file. Its functionality is used in components/SignUp.jsx
Firebase's Job: Firebase acts as the security guard and coat check attendant. When a user logs in, Firebase verifies their "ticket" (credentials). It then gives them a secure, temporary pass (an ID token) and stores it safely in the browser. Firebase's primary job is to manage this session and to know, at all times, whether the user's pass is valid.

Your Job: Your React app is the event host. Your job is to ask the guard who the current guest is. You need to set up a "listener" that constantly gets updates from the guard. When the guard tells you the guest's name, you can then greet them personally ("Welcome, Jane!") and give them access to the VIP areas (the logged-in parts of your app).

So, after the initial login, your role is to listen for authentication state changes from Firebase and use the data you receive to update your UI. The tool Firebase gives you for this is a special listener function called onAuthStateChanged. It's the most important function for managing user sessions on the client side.
