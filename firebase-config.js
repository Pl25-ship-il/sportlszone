const firebaseConfig = {
    apiKey: "AIzaSyAZE3C6jM4wIlqqT_fOM-BmLjY2kob6YIw",
    authDomain: "sportlszone.firebaseapp.com",
    projectId: "sportlszone",
    storageBucket: "sportlszone.firebasestorage.app",
    messagingSenderId: "890823261821",
    appId: "1:890823261821:web:ff44e9746061cfe4d57b14"
};

firebase.initializeApp(firebaseConfig);
window.db = firebase.firestore();

// ===== USERS =====
window.fbSaveUser = async function(user) {
    await db.collection('users').doc(user.username).set(user);
};

window.fbGetUser = async function(username) {
    const doc = await db.collection('users').doc(username).get();
    return doc.exists ? doc.data() : null;
};

window.fbGetAllUsers = async function() {
    const snap = await db.collection('users').get();
    return snap.docs.map(d => d.data());
};

window.fbDeleteUser = async function(username) {
    await db.collection('users').doc(username).delete();
};

window.fbUpdateUser = async function(username, data) {
    await db.collection('users').doc(username).update(data);
};

// ===== RECIPES =====
window.fbSaveRecipe = async function(recipe) {
    await db.collection('recipes').doc(String(recipe.id)).set(recipe);
};

window.fbGetAllRecipes = async function() {
    const snap = await db.collection('recipes').get();
    return snap.docs.map(d => d.data());
};

window.fbDeleteRecipe = async function(id) {
    await db.collection('recipes').doc(String(id)).delete();
};

// ===== SYNC: Firebase → localStorage =====
window.syncFromFirebase = async function() {
    try {
        // משתמשים
        const fbUsers = await fbGetAllUsers();
        if (fbUsers.length > 0) {
            const local = getUsers();
            const merged = [...local];
            fbUsers.forEach(fu => {
                if (!merged.find(u => u.username === fu.username)) {
                    merged.push(fu);
                } else {
                    const idx = merged.findIndex(u => u.username === fu.username);
                    merged[idx] = { ...merged[idx], ...fu };
                }
            });
            saveUsers(merged);
        }

        // מתכונים
        const fbRecipes = await fbGetAllRecipes();
        if (fbRecipes.length > 0) {
            const local = getRecipes();
            const merged = [...local];
            fbRecipes.forEach(fr => {
                if (!merged.find(r => r.id === fr.id)) merged.push(fr);
            });
            saveRecipes(merged);
        }
    } catch(e) {
        console.log('Firebase sync skipped:', e.message);
    }
};
