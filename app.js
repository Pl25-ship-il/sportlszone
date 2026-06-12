// ==================== AUTH ====================

function getUsers() {
    return JSON.parse(localStorage.getItem('sz_users') || '[]');
}
function saveUsers(users) {
    localStorage.setItem('sz_users', JSON.stringify(users));
}
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('sz_current_user') || 'null');
}

function doLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        showError('שם משתמש או סיסמה שגויים');
        return;
    }
    localStorage.setItem('sz_current_user', JSON.stringify(user));
    window.location.href = user.isAdmin ? 'admin.html' : 'index.html';
}

function doRegister() {
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const gender = document.getElementById('reg-gender').value;
    const age = parseInt(document.getElementById('reg-age').value);
    const weight = parseFloat(document.getElementById('reg-weight').value);
    const height = parseFloat(document.getElementById('reg-height').value);
    const goal = document.getElementById('reg-goal').value;

    if (!username || !email || !password || !age || !weight || !height) {
        showError('יש למלא את כל השדות'); return;
    }

    const users = getUsers();
    if (users.find(u => u.username === username)) { showError('שם המשתמש כבר קיים'); return; }

    const isFirstUser = users.length === 0;
    const newUser = { username, email, password, gender, age, weight, height, goal, isAdmin: isFirstUser, createdAt: new Date().toISOString() };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('sz_current_user', JSON.stringify(newUser));
    window.location.href = isFirstUser ? 'admin.html' : 'index.html';
}

function logout() {
    localStorage.removeItem('sz_current_user');
    window.location.href = 'index.html';
}

function showError(msg) {
    const el = document.getElementById('auth-error');
    if (el) { el.textContent = msg; el.style.display = 'block'; }
}

function checkAdminAccess() {
    const user = getCurrentUser();
    if (!user || !user.isAdmin) {
        window.location.href = 'login.html';
        return;
    }
    const nameEl = document.getElementById('admin-name');
    if (nameEl) nameEl.textContent = 'שלום, ' + user.username;
}

function updateHeaderAuth() {
    const user = getCurrentUser();
    const loginBtn = document.getElementById('login-btn');
    const adminBtn = document.getElementById('admin-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const statusEl = document.getElementById('user-status');

    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (statusEl) statusEl.textContent = 'שלום, ' + user.username;
        if (adminBtn && user.isAdmin) adminBtn.style.display = 'inline-block';
    }
}

// ==================== TRAINERS ====================

function getTrainers() {
    return JSON.parse(localStorage.getItem('sz_trainers') || '[]');
}
function saveTrainers(t) {
    localStorage.setItem('sz_trainers', JSON.stringify(t));
}

function addTrainer() {
    const name = document.getElementById('trainer-name').value.trim();
    const category = document.getElementById('trainer-category').value;
    const bio = document.getElementById('trainer-bio').value.trim();
    const phone = document.getElementById('trainer-phone').value.trim();
    if (!name) { alert('יש להזין שם מאמן'); return; }

    const trainers = getTrainers();
    trainers.push({ id: Date.now(), name, category, bio, phone });
    saveTrainers(trainers);
    document.getElementById('trainer-name').value = '';
    document.getElementById('trainer-bio').value = '';
    document.getElementById('trainer-phone').value = '';
    alert('המאמן נוסף בהצלחה!');
    renderAdminTrainers();
}

function deleteTrainer(id) {
    if (!confirm('למחוק מאמן זה?')) return;
    saveTrainers(getTrainers().filter(t => t.id !== id));
    renderAdminTrainers();
    renderTrainers();
}

function renderTrainers(category) {
    const grid = document.getElementById('trainers-grid');
    const noMsg = document.getElementById('no-trainers');
    if (!grid) return;
    let trainers = getTrainers();
    if (category) trainers = trainers.filter(t => t.category === category);
    const label = document.getElementById('filter-label');
    if (label) label.textContent = category ? '— ' + category : '';

    if (trainers.length === 0) {
        grid.innerHTML = '';
        if (noMsg) noMsg.style.display = 'block';
        return;
    }
    if (noMsg) noMsg.style.display = 'none';
    grid.innerHTML = trainers.map(t => `
        <div class="trainer-card">
            <div class="trainer-avatar">${t.name.charAt(0)}</div>
            <h3>${t.name}</h3>
            <span class="trainer-cat">${t.category}</span>
            <p>${t.bio || ''}</p>
            ${t.phone ? `<a href="tel:${t.phone}" class="btn-contact">📞 ${t.phone}</a>` : ''}
        </div>
    `).join('');
}

function renderAdminTrainers() {
    const el = document.getElementById('admin-trainers-list');
    if (!el) return;
    const trainers = getTrainers();
    if (trainers.length === 0) { el.innerHTML = '<p style="color:#888">אין מאמנים עדיין.</p>'; return; }
    el.innerHTML = trainers.map(t => `
        <div class="admin-item">
            <strong>${t.name}</strong> — ${t.category}
            <p style="margin:4px 0;font-size:14px;color:#666">${t.bio || ''}</p>
            <button class="btn-delete" onclick="deleteTrainer(${t.id})">מחק</button>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    renderTrainers(cat);
    document.getElementById('trainers').scrollIntoView({ behavior: 'smooth' });
}

// ==================== VIDEOS ====================

function getVideos() {
    return JSON.parse(localStorage.getItem('sz_videos') || '[]');
}
function saveVideos(v) {
    localStorage.setItem('sz_videos', JSON.stringify(v));
}

function uploadVideo() {
    const title = document.getElementById('video-title').value.trim();
    const category = document.getElementById('video-category').value;
    const file = document.getElementById('video-file').files[0];
    if (!title || !file) { alert('יש להזין כותרת ולבחור קובץ'); return; }

    const reader = new FileReader();
    reader.onload = function(e) {
        const videos = getVideos();
        videos.push({ id: Date.now(), title, category, src: e.target.result, type: 'local' });
        saveVideos(videos);
        document.getElementById('video-title').value = '';
        document.getElementById('video-file').value = '';
        alert('הסרטון הועלה בהצלחה!');
        renderAdminVideos();
        renderVideos();
    };
    reader.readAsDataURL(file);
}

function deleteVideo(id) {
    if (!confirm('למחוק סרטון זה?')) return;
    saveVideos(getVideos().filter(v => v.id !== id));
    renderAdminVideos();
    renderVideos();
}

function renderVideos() {
    const grid = document.getElementById('videos-grid');
    const noMsg = document.getElementById('no-videos');
    if (!grid) return;
    const allVideos = [...getVideos(), ...getEmbeds()];
    if (allVideos.length === 0) {
        grid.innerHTML = '';
        if (noMsg) noMsg.style.display = 'block';
        return;
    }
    if (noMsg) noMsg.style.display = 'none';
    grid.innerHTML = allVideos.map(v => {
        if (v.type === 'embed') {
            return `<div class="video-card">
                <div class="embed-wrapper">${getEmbedHTML(v.url)}</div>
                <h4>${v.title}</h4>
                <span class="trainer-cat">${v.category || ''}</span>
            </div>`;
        }
        return `<div class="video-card">
            <video controls src="${v.src}"></video>
            <h4>${v.title}</h4>
            <span class="trainer-cat">${v.category}</span>
        </div>`;
    }).join('');
}

function renderAdminVideos() {
    const el = document.getElementById('admin-videos-list');
    if (!el) return;
    const videos = getVideos();
    if (videos.length === 0) { el.innerHTML = '<p style="color:#888">אין סרטונים עדיין.</p>'; return; }
    el.innerHTML = videos.map(v => `
        <div class="admin-item">
            <strong>${v.title}</strong> — ${v.category}
            <button class="btn-delete" onclick="deleteVideo(${v.id})">מחק</button>
        </div>
    `).join('');
}

// ==================== EMBEDS ====================

function getEmbeds() {
    return JSON.parse(localStorage.getItem('sz_embeds') || '[]');
}
function saveEmbeds(e) {
    localStorage.setItem('sz_embeds', JSON.stringify(e));
}

function getEmbedHTML(url) {
    let embedUrl = url;
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    if (ytMatch) {
        embedUrl = 'https://www.youtube.com/embed/' + ytMatch[1];
        return `<iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
    }
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
        embedUrl = 'https://player.vimeo.com/video/' + vimeoMatch[1];
        return `<iframe src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
    }
    return `<iframe src="${url}" frameborder="0"></iframe>`;
}

function addEmbed() {
    const title = document.getElementById('embed-title').value.trim();
    const url = document.getElementById('embed-url').value.trim();
    if (!title || !url) { alert('יש למלא כותרת וקישור'); return; }

    const embeds = getEmbeds();
    embeds.push({ id: Date.now(), title, url, type: 'embed', category: '' });
    saveEmbeds(embeds);
    document.getElementById('embed-title').value = '';
    document.getElementById('embed-url').value = '';
    alert('התוכן נוסף!');
    renderAdminEmbeds();
}

function deleteEmbed(id) {
    if (!confirm('למחוק תוכן זה?')) return;
    saveEmbeds(getEmbeds().filter(e => e.id !== id));
    renderAdminEmbeds();
}

function renderAdminEmbeds() {
    const el = document.getElementById('admin-embed-list');
    if (!el) return;
    const embeds = getEmbeds();
    if (embeds.length === 0) { el.innerHTML = '<p style="color:#888">אין תוכן מוטמע עדיין.</p>'; return; }
    el.innerHTML = embeds.map(e => `
        <div class="admin-item">
            <strong>${e.title}</strong> — <a href="${e.url}" target="_blank">${e.url.substring(0,50)}...</a>
            <button class="btn-delete" onclick="deleteEmbed(${e.id})">מחק</button>
        </div>
    `).join('');
}

// ==================== NUTRITION ====================

function getNutritionists() {
    return JSON.parse(localStorage.getItem('sz_nutritionists') || '[]');
}
function saveNutritionists(d) { localStorage.setItem('sz_nutritionists', JSON.stringify(d)); }

function getRecipes() {
    return JSON.parse(localStorage.getItem('sz_recipes') || '[]');
}
function saveRecipes(d) { localStorage.setItem('sz_recipes', JSON.stringify(d)); }

function getMenus() {
    return JSON.parse(localStorage.getItem('sz_menus') || '[]');
}
function saveMenus(d) { localStorage.setItem('sz_menus', JSON.stringify(d)); }

function addNutritionist() {
    const name = document.getElementById('nut-name').value.trim();
    const spec = document.getElementById('nut-spec').value.trim();
    const bio = document.getElementById('nut-bio').value.trim();
    const phone = document.getElementById('nut-phone').value.trim();
    if (!name) { alert('יש להזין שם'); return; }
    const list = getNutritionists();
    list.push({ id: Date.now(), name, spec, bio, phone });
    saveNutritionists(list);
    document.getElementById('nut-name').value = '';
    document.getElementById('nut-spec').value = '';
    document.getElementById('nut-bio').value = '';
    document.getElementById('nut-phone').value = '';
    alert('התזונאי נוסף!');
    renderAdminNutritionists();
    renderNutritionists();
}

function deleteNutritionist(id) {
    if (!confirm('למחוק?')) return;
    saveNutritionists(getNutritionists().filter(n => n.id !== id));
    renderAdminNutritionists();
    renderNutritionists();
}

function addRecipe() {
    const title = document.getElementById('recipe-title').value.trim();
    const category = document.getElementById('recipe-category').value;
    const cal = document.getElementById('recipe-cal').value.trim();
    const ingredients = document.getElementById('recipe-ingredients').value.trim();
    const instructions = document.getElementById('recipe-instructions').value.trim();
    if (!title || !ingredients) { alert('יש למלא כותרת ומרכיבים'); return; }
    const list = getRecipes();
    list.push({ id: Date.now(), title, category, cal, ingredients, instructions });
    saveRecipes(list);
    ['recipe-title','recipe-cal','recipe-ingredients','recipe-instructions'].forEach(id => document.getElementById(id).value = '');
    alert('המתכון נוסף!');
    renderAdminRecipes();
    renderRecipes();
}

function deleteRecipe(id) {
    if (!confirm('למחוק?')) return;
    saveRecipes(getRecipes().filter(r => r.id !== id));
    renderAdminRecipes();
    renderRecipes();
}

function addMenu() {
    const title = document.getElementById('menu-title').value.trim();
    const goal = document.getElementById('menu-goal').value;
    const content = document.getElementById('menu-content').value.trim();
    if (!title || !content) { alert('יש למלא כותרת ותוכן'); return; }
    const list = getMenus();
    list.push({ id: Date.now(), title, goal, content });
    saveMenus(list);
    document.getElementById('menu-title').value = '';
    document.getElementById('menu-content').value = '';
    alert('התפריט נוסף!');
    renderAdminMenus();
    renderMenus();
}

function deleteMenu(id) {
    if (!confirm('למחוק?')) return;
    saveMenus(getMenus().filter(m => m.id !== id));
    renderAdminMenus();
    renderMenus();
}

function renderNutritionists() {
    const grid = document.getElementById('nutritionists-grid');
    if (!grid) return;
    const list = getNutritionists();
    if (list.length === 0) { grid.innerHTML = '<p style="color:#888;text-align:center">אין תזונאים עדיין.</p>'; return; }
    grid.innerHTML = list.map(n => `
        <div class="trainer-card">
            <div class="trainer-avatar">${n.name.charAt(0)}</div>
            <h3>${n.name}</h3>
            <span class="trainer-cat">${n.spec || 'תזונה'}</span>
            <p>${n.bio || ''}</p>
            ${n.phone ? `<a href="tel:${n.phone}" class="btn-contact">📞 ${n.phone}</a>` : ''}
        </div>
    `).join('');
}

function renderRecipes() {
    const grid = document.getElementById('recipes-grid');
    if (!grid) return;
    const list = getRecipes();
    if (list.length === 0) { grid.innerHTML = '<p style="color:#888;text-align:center">אין מתכונים עדיין.</p>'; return; }
    grid.innerHTML = list.map(r => `
        <div class="recipe-card">
            <div class="recipe-header">
                <h3>${r.title}</h3>
                <span class="trainer-cat">${r.category}</span>
                ${r.cal ? `<span class="cal-badge">🔥 ${r.cal} קל'</span>` : ''}
            </div>
            <div class="recipe-body">
                <p><strong>מרכיבים:</strong> ${r.ingredients}</p>
                ${r.instructions ? `<p style="margin-top:8px"><strong>הכנה:</strong> ${r.instructions}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function renderMenus() {
    const grid = document.getElementById('menus-grid');
    if (!grid) return;
    const list = getMenus();
    if (list.length === 0) { grid.innerHTML = '<p style="color:#888;text-align:center">אין תפריטים עדיין.</p>'; return; }
    const goalLabels = { lose: 'ירידה במשקל', gain: 'עלייה במסת שריר', maintain: 'שמירה על משקל' };
    grid.innerHTML = list.map(m => `
        <div class="menu-card">
            <div class="menu-header">
                <h3>${m.title}</h3>
                <span class="trainer-cat">${goalLabels[m.goal] || m.goal}</span>
            </div>
            <pre class="menu-content">${m.content}</pre>
        </div>
    `).join('');
}

function renderAdminNutritionists() {
    const el = document.getElementById('admin-nutritionists-list');
    if (!el) return;
    const list = getNutritionists();
    if (list.length === 0) { el.innerHTML = '<p style="color:#888">אין תזונאים עדיין.</p>'; return; }
    el.innerHTML = list.map(n => `
        <div class="admin-item">
            <strong>${n.name}</strong> — ${n.spec || ''}
            <button class="btn-delete" onclick="deleteNutritionist(${n.id})">מחק</button>
        </div>
    `).join('');
}

function renderAdminRecipes() {
    const el = document.getElementById('admin-recipes-list');
    if (!el) return;
    const list = getRecipes();
    if (list.length === 0) { el.innerHTML = '<p style="color:#888">אין מתכונים עדיין.</p>'; return; }
    el.innerHTML = list.map(r => `
        <div class="admin-item">
            <strong>${r.title}</strong> — ${r.category} ${r.cal ? `(${r.cal} קל')` : ''}
            <button class="btn-delete" onclick="deleteRecipe(${r.id})">מחק</button>
        </div>
    `).join('');
}

function renderAdminMenus() {
    const el = document.getElementById('admin-menus-list');
    if (!el) return;
    const list = getMenus();
    if (list.length === 0) { el.innerHTML = '<p style="color:#888">אין תפריטים עדיין.</p>'; return; }
    el.innerHTML = list.map(m => `
        <div class="admin-item">
            <strong>${m.title}</strong> — ${m.goal}
            <button class="btn-delete" onclick="deleteMenu(${m.id})">מחק</button>
        </div>
    `).join('');
}

// ==================== CALORIE CALCULATOR ====================

function calcCalories() {
    const user = getCurrentUser();
    let weight = parseFloat(document.getElementById('calc-weight').value);
    let height = parseFloat(document.getElementById('calc-height').value);
    let age = parseInt(document.getElementById('calc-age').value);
    const gender = document.getElementById('calc-gender').value;
    const activity = parseFloat(document.getElementById('calc-activity').value);
    const goal = document.getElementById('calc-goal').value;

    if (!weight || !height || !age) { alert('יש למלא את כל השדות'); return; }

    // Mifflin-St Jeor
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    let tdee = bmr * activity;

    let target = tdee;
    let goalText = '';
    if (goal === 'lose') { target = tdee - 500; goalText = "ירידה במשקל (גירעון 500 קל')"; }
    else if (goal === 'gain') { target = tdee + 300; goalText = "עלייה במסת שריר (עודף 300 קל')"; }
    else { goalText = 'שמירה על משקל'; }

    const protein = Math.round(weight * 2);
    const fat = Math.round(target * 0.25 / 9);
    const carbs = Math.round((target - protein * 4 - fat * 9) / 4);

    const result = document.getElementById('calc-result');
    if (!result) return;
    result.style.display = 'block';
    result.innerHTML = `
        <div class="calc-result-box">
            <h3>התוצאות שלך</h3>
            <div class="calc-stats">
                <div class="calc-stat"><span class="calc-num">${Math.round(bmr)}</span><span class="calc-label">BMR (מנוחה)</span></div>
                <div class="calc-stat"><span class="calc-num">${Math.round(tdee)}</span><span class="calc-label">TDEE (יומי)</span></div>
                <div class="calc-stat highlight"><span class="calc-num">${Math.round(target)}</span><span class="calc-label">מטרה יומית</span></div>
            </div>
            <p class="calc-goal-text">מטרה: <strong>${goalText}</strong></p>
            <div class="macro-grid">
                <div class="macro"><span>${protein}g</span><p class="macro-label">חלבון</p></div>
                <div class="macro"><span>${carbs}g</span><p class="macro-label">פחמימות</p></div>
                <div class="macro"><span>${fat}g</span><p class="macro-label">שומן</p></div>
            </div>
        </div>
    `;

    if (user) {
        const users = getUsers();
        const idx = users.findIndex(u => u.username === user.username);
        if (idx !== -1) {
            users[idx].lastCalcResult = { calories: Math.round(target), protein, carbs, fat, goal };
            saveUsers(users);
            localStorage.setItem('sz_current_user', JSON.stringify(users[idx]));
        }
    }
}

// ==================== USERS ====================

function renderUsers() {
    const el = document.getElementById('users-list');
    if (!el) return;
    const users = getUsers();
    el.innerHTML = `<table class="users-table">
        <thead><tr><th>שם משתמש</th><th>אימייל</th><th>תפקיד</th><th>תאריך הצטרפות</th></tr></thead>
        <tbody>
        ${users.map(u => `<tr>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.isAdmin ? '👑 Admin' : 'משתמש'}</td>
            <td>${new Date(u.createdAt).toLocaleDateString('he-IL')}</td>
        </tr>`).join('')}
        </tbody>
    </table>`;
}

// ==================== INIT ====================

function seedDefaultUsers() {
    let users = getUsers();
    if (!users.find(u => u.username === 'admin')) {
        users = users.filter(u => u.username !== 'admin');
        users.unshift({ username: 'admin', email: 'admin@sportzone.com', password: 'Admin1234', isAdmin: true, createdAt: new Date().toISOString() });
    }
    if (!users.find(u => u.username === 'lior')) {
        users.push({ username: 'lior', email: 'lior@sportzone.com', password: 'Lior1234', isAdmin: false, createdAt: new Date().toISOString() });
    }
    saveUsers(users);
}

document.addEventListener('DOMContentLoaded', function() {
    seedDefaultUsers();
    updateHeaderAuth();
    if (document.getElementById('trainers-grid')) renderTrainers();
    if (document.getElementById('videos-grid')) renderVideos();
    if (document.getElementById('nutritionists-grid')) renderNutritionists();
    if (document.getElementById('recipes-grid')) renderRecipes();
    if (document.getElementById('menus-grid')) renderMenus();

    // Pre-fill calculator from user profile
    const user = getCurrentUser();
    if (user) {
        if (document.getElementById('calc-weight') && user.weight) document.getElementById('calc-weight').value = user.weight;
        if (document.getElementById('calc-height') && user.height) document.getElementById('calc-height').value = user.height;
        if (document.getElementById('calc-age') && user.age) document.getElementById('calc-age').value = user.age;
        if (document.getElementById('calc-gender') && user.gender) document.getElementById('calc-gender').value = user.gender;
        if (document.getElementById('calc-goal') && user.goal) document.getElementById('calc-goal').value = user.goal;
    }
});
