// ==================== WORKOUT PLANS ====================

function getWorkoutPlans() {
    return JSON.parse(localStorage.getItem('sz_workouts') || '[]');
}
function saveWorkoutPlans(d) { localStorage.setItem('sz_workouts', JSON.stringify(d)); }

function seedDefaultWorkouts() {
    if (getWorkoutPlans().length > 0) return;
    const plans = [
        {
            id: 1, category: 'כדורגל', title: 'תוכנית כושר שחקן כדורגל', level: 'בינוני',
            description: 'תוכנית שבועית לשיפור מהירות, סיבולת וכוח רגליים לשחקני כדורגל',
            schedule: [
                { day: 'יום א׳', focus: '🏃 ריצה וסיבולת', exercises: [
                    { name: 'חימום ריצה קלה', sets: '1', reps: '10 דקות', rest: '-' },
                    { name: 'ספרינט 30 מטר', sets: '8', reps: '30 מטר', rest: '45 שניות' },
                    { name: 'ריצת אגילי (סולם)', sets: '4', reps: '20 מטר', rest: '30 שניות' },
                    { name: 'ריצה אירובית', sets: '1', reps: '20 דקות', rest: '-' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח רגליים', exercises: [
                    { name: 'סקוואט', sets: '4', reps: '12', rest: '90 שניות' },
                    { name: 'לאנג׳ עם הליכה', sets: '3', reps: '20 מטר', rest: '60 שניות' },
                    { name: 'קפיצות פליומטריות', sets: '4', reps: '10', rest: '60 שניות' },
                    { name: 'עגל עומד', sets: '4', reps: '20', rest: '45 שניות' }
                ]},
                { day: 'יום ה׳', focus: '⚡ מהירות ותגובה', exercises: [
                    { name: 'דריבל עם חרוטים', sets: '5', reps: '30 מטר', rest: '30 שניות' },
                    { name: 'שינויי כיוון מהירים', sets: '6', reps: '15 מטר', rest: '45 שניות' },
                    { name: 'קפיצות צד לצד', sets: '4', reps: '30 שניות', rest: '30 שניות' },
                    { name: 'ריצת אינטרוולים', sets: '6', reps: '1 דקה מהר / 1 דקה קל', rest: '-' }
                ]},
                { day: 'יום ו׳', focus: '🧘 גמישות והתאוששות', exercises: [
                    { name: 'מתיחת ירך קדמית', sets: '2', reps: '45 שניות כל צד', rest: '-' },
                    { name: 'מתיחת שרירי הגב', sets: '2', reps: '45 שניות', rest: '-' },
                    { name: 'יוגה / פילאטיס קל', sets: '1', reps: '20 דקות', rest: '-' }
                ]}
            ]
        },
        {
            id: 2, category: 'כדורסל', title: 'תוכנית כדורסלן מתפתח', level: 'מתחיל-בינוני',
            description: 'תוכנית לשיפור קפיצה, מהירות תגובה וכוח עליון לשחקני כדורסל',
            schedule: [
                { day: 'יום א׳', focus: '🦵 כוח וקפיצה', exercises: [
                    { name: 'סקוואט קפיצה', sets: '5', reps: '8', rest: '90 שניות' },
                    { name: 'דד-ליפט רומני', sets: '4', reps: '10', rest: '90 שניות' },
                    { name: 'Box Jump', sets: '5', reps: '6', rest: '60 שניות' },
                    { name: 'Calf Raises', sets: '4', reps: '25', rest: '45 שניות' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח עליון וזריקה', exercises: [
                    { name: 'שכיבות שמיכה', sets: '4', reps: '15', rest: '60 שניות' },
                    { name: 'מתח (Pull-up)', sets: '4', reps: 'מקסימום', rest: '90 שניות' },
                    { name: 'לחיצת כתפיים', sets: '4', reps: '12', rest: '60 שניות' },
                    { name: 'כדור רפואה - זריקות', sets: '4', reps: '15', rest: '45 שניות' }
                ]},
                { day: 'יום ה׳', focus: '⚡ מהירות ואגילי', exercises: [
                    { name: 'T-Drill', sets: '6', reps: '1 סיבוב', rest: '45 שניות' },
                    { name: 'ספרינט 20 מטר', sets: '8', reps: '20 מטר', rest: '30 שניות' },
                    { name: 'סולם אגילי', sets: '4', reps: '20 מטר', rest: '30 שניות' },
                    { name: 'שינויי כיוון עם כדור', sets: '4', reps: '30 שניות', rest: '30 שניות' }
                ]},
                { day: 'יום ו׳', focus: '🎯 מיומנויות ותנועה', exercises: [
                    { name: 'זריקות חופשיות', sets: '4', reps: '25 זריקות', rest: '-' },
                    { name: 'דריבל בשתי ידיים', sets: '3', reps: '2 דקות', rest: '30 שניות' },
                    { name: 'מתיחות ויוגה', sets: '1', reps: '20 דקות', rest: '-' }
                ]}
            ]
        },
        {
            id: 3, category: 'טניס', title: 'תוכנית כושר לשחקן טניס', level: 'בינוני',
            description: 'תוכנית לשיפור מהירות תגובה, גמישות, כוח וסיבולת לשחקני טניס',
            schedule: [
                { day: 'יום א׳', focus: '⚡ מהירות תגובה', exercises: [
                    { name: 'ריצת Side-shuffle', sets: '6', reps: '15 מטר', rest: '30 שניות' },
                    { name: 'ספרינט לנקודה עם עצירה', sets: '8', reps: '10 מטר', rest: '30 שניות' },
                    { name: 'תרגיל Shadow Footwork', sets: '4', reps: '45 שניות', rest: '30 שניות' },
                    { name: 'Reaction Ball', sets: '4', reps: '2 דקות', rest: '30 שניות' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח ויציבות', exercises: [
                    { name: 'פלאנק', sets: '4', reps: '60 שניות', rest: '45 שניות' },
                    { name: 'רוטציות פלג גוף עליון עם משקל', sets: '4', reps: '15 כל צד', rest: '45 שניות' },
                    { name: 'שכיבות שמיכה', sets: '4', reps: '15', rest: '60 שניות' },
                    { name: 'סקוואט + רוטציה', sets: '3', reps: '12', rest: '60 שניות' }
                ]},
                { day: 'יום ה׳', focus: '🏃 סיבולת', exercises: [
                    { name: 'ריצה בינונית', sets: '1', reps: '30 דקות', rest: '-' },
                    { name: 'אינטרוולים על המגרש', sets: '8', reps: '1 דקה מהר / 30 שניות קל', rest: '-' }
                ]},
                { day: 'יום ו׳', focus: '🧘 גמישות', exercises: [
                    { name: 'מתיחת כתפיים', sets: '3', reps: '45 שניות כל כתף', rest: '-' },
                    { name: 'מתיחת ירך', sets: '3', reps: '45 שניות כל צד', rest: '-' },
                    { name: 'יוגה לשחקני טניס', sets: '1', reps: '20 דקות', rest: '-' }
                ]}
            ]
        },
        {
            id: 4, category: 'שחייה', title: 'תוכנית אימון שחייה', level: 'מתחיל-בינוני',
            description: 'תוכנית שבועית לשיפור טכניקה, סיבולת וכוח שחיינים',
            schedule: [
                { day: 'יום א׳', focus: '🏊 טכניקה וסיבולת', exercises: [
                    { name: 'חימום חופשי', sets: '1', reps: '200 מטר', rest: '2 דקות' },
                    { name: 'שחיית חזה - מיקוד טכניקה', sets: '4', reps: '50 מטר', rest: '45 שניות' },
                    { name: 'שחיית גב', sets: '4', reps: '50 מטר', rest: '45 שניות' },
                    { name: 'קריסדנס (ריצת סיום)', sets: '1', reps: '100 מטר', rest: '-' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח יבשה', exercises: [
                    { name: 'Pull-up רחב', sets: '4', reps: '10', rest: '90 שניות' },
                    { name: 'חתירה עם גומיות', sets: '4', reps: '15', rest: '60 שניות' },
                    { name: 'פלאנק', sets: '4', reps: '60 שניות', rest: '45 שניות' },
                    { name: 'ברפי', sets: '4', reps: '12', rest: '60 שניות' }
                ]},
                { day: 'יום ה׳', focus: '⚡ מהירות', exercises: [
                    { name: 'ספרינטים 25 מטר', sets: '10', reps: '25 מטר', rest: '30 שניות' },
                    { name: 'שחייה פרפר', sets: '4', reps: '25 מטר', rest: '60 שניות' },
                    { name: 'אינטרוולים חופשי', sets: '6', reps: '50 מטר מהר', rest: '30 שניות' }
                ]},
                { day: 'יום ו׳', focus: '🧘 מתיחות ויוגה', exercises: [
                    { name: 'מתיחת כתפיים וגב', sets: '3', reps: '45 שניות', rest: '-' },
                    { name: 'יוגה לשחיינים', sets: '1', reps: '25 דקות', rest: '-' }
                ]}
            ]
        },
        {
            id: 5, category: 'ריצה', title: 'תוכנית ריצה 5K למתחילים', level: 'מתחיל',
            description: 'תוכנית 8 שבועות להכנה לריצת 5 ק"מ ראשונה — מאפס ועד הקו',
            schedule: [
                { day: 'יום א׳', focus: '🏃 ריצה/הליכה', exercises: [
                    { name: 'הליכה מהירה', sets: '1', reps: '5 דקות חימום', rest: '-' },
                    { name: 'ריצה קלה / הליכה לסירוגין', sets: '8', reps: '1 דקה ריצה / 90 שניות הליכה', rest: '-' },
                    { name: 'הליכה - קירור', sets: '1', reps: '5 דקות', rest: '-' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח לרצים', exercises: [
                    { name: 'סקוואט', sets: '3', reps: '15', rest: '60 שניות' },
                    { name: 'לאנג׳', sets: '3', reps: '12 כל רגל', rest: '60 שניות' },
                    { name: 'גשר ישבן', sets: '3', reps: '20', rest: '45 שניות' },
                    { name: 'פלאנק', sets: '3', reps: '45 שניות', rest: '45 שניות' }
                ]},
                { day: 'יום ה׳', focus: '🏃 ריצה קלה', exercises: [
                    { name: 'ריצה רציפה קלה', sets: '1', reps: '20-25 דקות בקצב נוח', rest: '-' }
                ]},
                { day: 'יום ו׳', focus: '🧘 מתיחות', exercises: [
                    { name: 'מתיחת שוק', sets: '2', reps: '45 שניות כל רגל', rest: '-' },
                    { name: 'מתיחת ירך קדמית', sets: '2', reps: '45 שניות כל רגל', rest: '-' },
                    { name: 'גלגל קצף לרגליים', sets: '1', reps: '10 דקות', rest: '-' }
                ]}
            ]
        },
        {
            id: 6, category: 'MMA', title: 'תוכנית כושר MMA ביתי', level: 'בינוני-מתקדם',
            description: 'תוכנית אינטנסיבית לשיפור כוח, קרדיו ומיומנויות לוחמה',
            schedule: [
                { day: 'יום א׳', focus: '🥊 קרדיו ואגרוף', exercises: [
                    { name: 'חבל קפיצה', sets: '5', reps: '3 דקות', rest: '1 דקה' },
                    { name: 'שק אגרוף - קומבינציות', sets: '5', reps: '2 דקות', rest: '1 דקה' },
                    { name: 'Shadow Boxing', sets: '4', reps: '2 דקות', rest: '1 דקה' },
                    { name: 'ברפי', sets: '4', reps: '15', rest: '45 שניות' }
                ]},
                { day: 'יום ג׳', focus: '💪 כוח פונקציונלי', exercises: [
                    { name: 'שכיבות שמיכה נפיצות', sets: '5', reps: '10', rest: '60 שניות' },
                    { name: 'מתח (Pull-up)', sets: '5', reps: 'מקסימום', rest: '90 שניות' },
                    { name: 'סקוואט קפיצה', sets: '4', reps: '12', rest: '60 שניות' },
                    { name: 'Mountain Climbers', sets: '4', reps: '30 שניות', rest: '30 שניות' }
                ]},
                { day: 'יום ה׳', focus: '🦵 כוח תחתון + ליבה', exercises: [
                    { name: 'דד-ליפט', sets: '4', reps: '8', rest: '2 דקות' },
                    { name: 'סקוואט רומני', sets: '4', reps: '12', rest: '90 שניות' },
                    { name: 'פלאנק + רוטציה', sets: '4', reps: '45 שניות', rest: '45 שניות' },
                    { name: 'כפיפות בטן', sets: '4', reps: '25', rest: '30 שניות' }
                ]},
                { day: 'יום ו׳', focus: '⚡ HIIT + גמישות', exercises: [
                    { name: 'HIIT 20/10 × 8 סיבובים', sets: '3', reps: '4 דקות', rest: '2 דקות' },
                    { name: 'מתיחות מלאות', sets: '1', reps: '20 דקות', rest: '-' }
                ]}
            ]
        }
    ];
    saveWorkoutPlans(plans);
}

function renderWorkoutPlans(category) {
    const grid = document.getElementById('workouts-grid');
    if (!grid) return;
    let plans = getWorkoutPlans();
    if (category) plans = plans.filter(p => p.category === category);
    if (plans.length === 0) { grid.innerHTML = '<p style="color:#888;text-align:center">אין תוכניות אימון עדיין.</p>'; return; }
    grid.innerHTML = plans.map(p => `
        <div class="workout-card" onclick="toggleWorkoutDetails(${p.id})">
            <div class="workout-header">
                <div>
                    <h3>${p.title}</h3>
                    <p class="workout-desc">${p.description}</p>
                </div>
                <div style="text-align:left">
                    <span class="level-badge">${p.level}</span>
                    <span class="trainer-cat" style="display:block;margin-top:6px;">${p.category}</span>
                </div>
            </div>
            <div class="workout-details" id="workout-details-${p.id}" style="display:none">
                ${p.schedule.map(day => `
                    <div class="workout-day">
                        <h4>${day.day} — ${day.focus}</h4>
                        <table class="exercise-table">
                            <thead><tr><th>תרגיל</th><th>סטים</th><th>חזרות</th><th>מנוחה</th></tr></thead>
                            <tbody>
                                ${day.exercises.map(ex => `
                                    <tr>
                                        <td>${ex.name}</td>
                                        <td>${ex.sets}</td>
                                        <td>${ex.reps}</td>
                                        <td>${ex.rest}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `).join('')}
            </div>
            <p class="workout-toggle-hint">לחץ לפתיחה ▼</p>
        </div>
    `).join('');
}

function toggleWorkoutDetails(id) {
    const el = document.getElementById('workout-details-' + id);
    const cards = document.querySelectorAll('.workout-card');
    const hints = document.querySelectorAll('.workout-toggle-hint');
    const isOpen = el.style.display !== 'none';
    el.style.display = isOpen ? 'none' : 'block';
    const card = el.closest('.workout-card');
    const hint = card.querySelector('.workout-toggle-hint');
    hint.textContent = isOpen ? 'לחץ לפתיחה ▼' : 'לחץ לסגירה ▲';
}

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

async function doLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    let user = null;

    // חיפוש מקומי קודם
    const localUsers = getUsers();
    user = localUsers.find(u => u.username === username && u.password === password);

    // אם לא נמצא מקומית — חפש ב-Firebase
    if (!user && typeof fbGetUser !== 'undefined') {
        try {
            const fbUser = await fbGetUser(username);
            if (fbUser && fbUser.password === password) {
                user = fbUser;
                // שמור מקומית לפעם הבאה
                const users = getUsers();
                if (!users.find(u => u.username === username)) {
                    users.push(fbUser);
                    saveUsers(users);
                }
            }
        } catch(e) {}
    }

    if (!user) { showError('שם משתמש או סיסמה שגויים'); return; }
    if (user.blocked) { showError('החשבון שלך חסום. פנה למנהל האתר.'); return; }
    localStorage.setItem('sz_current_user', JSON.stringify(user));
    window.location.href = user.isAdmin ? 'admin.html' : 'index.html';
}

async function doRegister() {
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
    const newUser = { username, email, password, gender, age, weight, height, goal, isAdmin: isFirstUser, createdAt: new Date().toISOString(), blocked: false };
    users.push(newUser);
    saveUsers(users);

    // שמור גם ב-Firebase
    if (typeof fbSaveUser !== 'undefined') {
        try { await fbSaveUser(newUser); } catch(e) {}
    }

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

    const registerBtn = document.getElementById('register-btn');
    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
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

function filterWorkouts(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderWorkoutPlans(category);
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
    const titleEl = document.getElementById('recipe-title');
    const calEl = document.getElementById('recipe-cal');
    const ingEl = document.getElementById('recipe-ingredients');
    const instEl = document.getElementById('recipe-instructions');
    const catEl = document.getElementById('recipe-category');
    if (!titleEl) return;
    const title = titleEl.value.trim();
    const category = catEl ? catEl.value : 'כללי';
    const cal = calEl ? calEl.value.trim() : '';
    const ingredients = ingEl ? ingEl.value.trim() : '';
    const instructions = instEl ? instEl.value.trim() : '';
    if (!title || !ingredients) { alert('יש למלא כותרת ומרכיבים'); return; }
    const user = getCurrentUser();
    const list = getRecipes();
    list.push({ id: Date.now(), title, category, cal, ingredients, instructions, addedBy: user ? user.username : 'אנונימי' });
    saveRecipes(list);
    [titleEl, calEl, ingEl, instEl].forEach(el => { if (el) el.value = ''; });
    alert('המתכון נוסף בהצלחה!');
    renderAdminRecipes();
    renderRecipes();
}

function toggleUserRecipeForm() {
    const form = document.getElementById('user-recipe-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function addUserRecipe() {
    const title = document.getElementById('user-recipe-title').value.trim();
    const category = document.getElementById('user-recipe-category').value;
    const cal = document.getElementById('user-recipe-cal').value.trim();
    const ingredients = document.getElementById('user-recipe-ingredients').value.trim();
    const instructions = document.getElementById('user-recipe-instructions').value.trim();
    if (!title || !ingredients) { alert('יש למלא כותרת ומרכיבים'); return; }
    const user = getCurrentUser();
    if (!user) { alert('יש להתחבר כדי להוסיף מתכון'); return; }
    const list = getRecipes();
    list.push({ id: Date.now(), title, category, cal, ingredients, instructions, addedBy: user.username });
    saveRecipes(list);
    document.getElementById('user-recipe-title').value = '';
    document.getElementById('user-recipe-cal').value = '';
    document.getElementById('user-recipe-ingredients').value = '';
    document.getElementById('user-recipe-instructions').value = '';
    document.getElementById('user-recipe-form').style.display = 'none';
    alert('המתכון שלך נוסף בהצלחה!');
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
                ${(r.protein || r.carbs || r.fat || r.fiber) ? `
                <div class="recipe-macros">
                    ${r.protein ? `<span class="macro-pill macro-protein">💪 חלבון ${r.protein}ג'</span>` : ''}
                    ${r.carbs ? `<span class="macro-pill macro-carbs">🌾 פחמימות ${r.carbs}ג'</span>` : ''}
                    ${r.fat ? `<span class="macro-pill macro-fat">🥑 שומן ${r.fat}ג'</span>` : ''}
                    ${r.fiber ? `<span class="macro-pill macro-fiber">🥦 סיבים ${r.fiber}ג'</span>` : ''}
                </div>` : ''}
                <p><strong>מרכיבים:</strong> ${r.ingredients}</p>
                ${r.instructions ? `<p style="margin-top:8px"><strong>הכנה:</strong> ${r.instructions}</p>` : ''}
                ${r.addedBy ? `<p style="margin-top:8px;font-size:12px;color:#aaa;">נוסף על ידי: ${r.addedBy}</p>` : ''}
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
    el.innerHTML = `
    <div style="margin-bottom:20px;">
        <button type="button" class="btn-primary" onclick="showAddUserForm()">+ הוסף משתמש</button>
    </div>
    <div id="add-user-form" style="display:none; background:#f8f9fa; border-radius:10px; padding:20px; margin-bottom:24px; max-width:500px;">
        <h3 style="margin-bottom:14px; color:#1a1a2e;">הוסף משתמש חדש</h3>
        <label style="display:block;font-weight:bold;margin-bottom:4px;">שם משתמש</label>
        <input type="text" id="new-user-username" placeholder="שם משתמש" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:10px;font-size:15px;">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">אימייל</label>
        <input type="email" id="new-user-email" placeholder="אימייל" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:10px;font-size:15px;">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">סיסמה</label>
        <input type="password" id="new-user-password" placeholder="סיסמה" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:10px;font-size:15px;">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">תפקיד</label>
        <select id="new-user-role" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:14px;font-size:15px;">
            <option value="user">משתמש רגיל</option>
            <option value="admin">מנהל (Admin)</option>
        </select>
        <div style="display:flex;gap:10px;">
            <button type="button" class="btn-primary" onclick="adminAddUser()">צור משתמש</button>
            <button type="button" class="btn-logout" onclick="document.getElementById('add-user-form').style.display='none'">ביטול</button>
        </div>
        <p id="add-user-error" style="color:red;margin-top:8px;display:none;"></p>
    </div>
    <div id="edit-user-form" style="display:none; background:#fff3cd; border-radius:10px; padding:20px; margin-bottom:24px; max-width:500px; border:1px solid #ffc107;">
        <h3 style="margin-bottom:14px; color:#1a1a2e;">עריכת משתמש</h3>
        <input type="hidden" id="edit-user-id">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">אימייל</label>
        <input type="email" id="edit-user-email" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:10px;font-size:15px;">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">סיסמה חדשה (השאר ריק לאי שינוי)</label>
        <input type="password" id="edit-user-password" placeholder="סיסמה חדשה" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:10px;font-size:15px;">
        <label style="display:block;font-weight:bold;margin-bottom:4px;">תפקיד</label>
        <select id="edit-user-role" style="width:100%;padding:9px;border:1px solid #ddd;border-radius:6px;margin-bottom:14px;font-size:15px;">
            <option value="user">משתמש רגיל</option>
            <option value="admin">מנהל (Admin)</option>
        </select>
        <div style="display:flex;gap:10px;">
            <button type="button" class="btn-primary" onclick="adminSaveEditUser()">שמור שינויים</button>
            <button type="button" class="btn-logout" onclick="document.getElementById('edit-user-form').style.display='none'">ביטול</button>
        </div>
    </div>
    <table class="users-table">
        <thead><tr><th>שם משתמש</th><th>אימייל</th><th>תפקיד</th><th>סטטוס</th><th>תאריך הצטרפות</th><th>פעולות</th></tr></thead>
        <tbody>
        ${users.map(u => `<tr style="${u.blocked ? 'opacity:0.5;background:#fff0f0;' : ''}">
            <td><strong>${u.username}</strong></td>
            <td>${u.email || '-'}</td>
            <td>${u.isAdmin ? '👑 Admin' : '👤 משתמש'}</td>
            <td>${u.blocked ? '<span style="color:red;font-weight:bold;">🚫 חסום</span>' : '<span style="color:green;">✅ פעיל</span>'}</td>
            <td>${u.createdAt ? new Date(u.createdAt).toLocaleDateString('he-IL') : '-'}</td>
            <td style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" onclick="adminEditUser('${u.username}')" style="background:#3498db;color:#fff;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;font-size:12px;">✏️ ערוך</button>
                <button type="button" onclick="adminToggleBlock('${u.username}')" style="background:${u.blocked ? '#27ae60' : '#e67e22'};color:#fff;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;font-size:12px;">${u.blocked ? '✅ בטל חסימה' : '🚫 חסום'}</button>
                ${u.username !== 'admin' ? `<button type="button" onclick="adminDeleteUser('${u.username}')" style="background:#e74c3c;color:#fff;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;font-size:12px;">🗑️ מחק</button>` : ''}
            </td>
        </tr>`).join('')}
        </tbody>
    </table>`;
}

function showAddUserForm() {
    document.getElementById('add-user-form').style.display = 'block';
    document.getElementById('edit-user-form').style.display = 'none';
}

function adminAddUser() {
    const username = document.getElementById('new-user-username').value.trim();
    const email = document.getElementById('new-user-email').value.trim();
    const password = document.getElementById('new-user-password').value;
    const role = document.getElementById('new-user-role').value;
    const errEl = document.getElementById('add-user-error');
    errEl.style.display = 'none';
    if (!username || !password) { errEl.textContent = 'שם משתמש וסיסמה הם שדות חובה'; errEl.style.display='block'; return; }
    const users = getUsers();
    if (users.find(u => u.username === username)) { errEl.textContent = 'שם משתמש כבר קיים'; errEl.style.display='block'; return; }
    const newUser = { username, email, password, isAdmin: role === 'admin', createdAt: new Date().toISOString(), blocked: false };
    users.push(newUser);
    saveUsers(users);
    if (typeof fbSaveUser !== 'undefined') fbSaveUser(newUser).catch(() => {});
    document.getElementById('add-user-form').style.display = 'none';
    document.getElementById('new-user-username').value = '';
    document.getElementById('new-user-email').value = '';
    document.getElementById('new-user-password').value = '';
    renderUsers();
}

function adminEditUser(username) {
    const users = getUsers();
    const u = users.find(x => x.username === username);
    if (!u) return;
    document.getElementById('edit-user-id').value = username;
    document.getElementById('edit-user-email').value = u.email || '';
    document.getElementById('edit-user-password').value = '';
    document.getElementById('edit-user-role').value = u.isAdmin ? 'admin' : 'user';
    document.getElementById('edit-user-form').style.display = 'block';
    document.getElementById('add-user-form').style.display = 'none';
    document.getElementById('edit-user-form').scrollIntoView({ behavior: 'smooth' });
}

function adminSaveEditUser() {
    const username = document.getElementById('edit-user-id').value;
    const email = document.getElementById('edit-user-email').value.trim();
    const password = document.getElementById('edit-user-password').value;
    const role = document.getElementById('edit-user-role').value;
    const users = getUsers();
    const idx = users.findIndex(u => u.username === username);
    if (idx === -1) return;
    users[idx].email = email;
    users[idx].isAdmin = role === 'admin';
    if (password) users[idx].password = password;
    saveUsers(users);
    if (typeof fbSaveUser !== 'undefined') fbSaveUser(users[idx]).catch(() => {});
    document.getElementById('edit-user-form').style.display = 'none';
    renderUsers();
}

function adminToggleBlock(username) {
    const users = getUsers();
    const idx = users.findIndex(u => u.username === username);
    if (idx === -1) return;
    users[idx].blocked = !users[idx].blocked;
    saveUsers(users);
    if (typeof fbSaveUser !== 'undefined') fbSaveUser(users[idx]).catch(() => {});
    renderUsers();
}

function adminDeleteUser(username) {
    if (!confirm(`למחוק את המשתמש "${username}"? לא ניתן לבטל.`)) return;
    const users = getUsers().filter(u => u.username !== username);
    saveUsers(users);
    if (typeof fbDeleteUser !== 'undefined') fbDeleteUser(username).catch(() => {});
    renderUsers();
}

// ==================== INIT ====================

function seedDefaultRecipes() {
    const existing = getRecipes();
    const existingIds = new Set(existing.map(r => r.id));
    const defaults = [
        {
            id: 1, title: 'פנקייק חלבון', category: 'ארוחת בוקר', cal: '320',
            protein: '28', carbs: '32', fat: '8', fiber: '3',
            ingredients: '2 ביצים, 1 בננה בשלה, 1 כף אבקת חלבון וניל, קורט סודה לשתייה',
            instructions: 'מועכים את הבננה, מערבבים עם הביצים ואבקת החלבון. מטגנים במחבת עם מעט שמן קוקוס על אש בינונית 2-3 דקות מכל צד. מגישים עם פירות טריים ודבש.'
        },
        {
            id: 2, title: 'שייק בוקר בננה שוקולד', category: 'שייק חלבון', cal: '380',
            protein: '35', carbs: '40', fat: '9', fiber: '4',
            ingredients: '1 בננה קפואה, 2 כפות אבקת חלבון שוקולד, 250 מל חלב שקדים, 1 כף חמאת בוטנים, קרח',
            instructions: 'מכניסים את כל המרכיבים לבלנדר וטוחנים עד לקבלת מרקם חלק וקרמי. מגישים מיד.'
        },
        {
            id: 3, title: 'קערת אסאי', category: 'ארוחת בוקר', cal: '290',
            protein: '8', carbs: '52', fat: '7', fiber: '8',
            ingredients: '100 גר אסאי קפוא, 1 בננה, 100 מל מיץ תפוחים טבעי, טופינגס: גרנולה, פירות יער, פרוסות בננה, דבש',
            instructions: 'טוחנים אסאי עם בננה ומיץ תפוחים עד לקבלת מרקם סמיך. יוצקים לקערה ומסדרים מעל טופינגס לפי טעם.'
        },
        {
            id: 4, title: 'עוגיות שיבולת שועל שוקולד', category: 'חטיף בריא', cal: '180',
            protein: '6', carbs: '30', fat: '5', fiber: '4',
            ingredients: '2 כוסות שיבולת שועל, 2 בננות בשלות, 3 כפות קקאו, 2 כפות דבש, חופן שוקולד צ\'יפס מריר, קורט מלח',
            instructions: 'מחממים תנור ל-180 מעלות. מועכים בננות, מערבבים עם שאר המרכיבים. מעצבים עוגיות על תבנית עם נייר אפייה. אופים 12-15 דקות.'
        },
        {
            id: 5, title: 'סלט טונה אבוקדו', category: 'ארוחת צהריים', cal: '350',
            protein: '34', carbs: '10', fat: '18', fiber: '7',
            ingredients: '1 קופסת טונה במים, 1 אבוקדו, עגבניות שרי, מלפפון, בצל סגול, לימון, שמן זית, מלח ופלפל',
            instructions: 'מערבבים טונה עם אבוקדו חתוך לקוביות. מוסיפים ירקות חתוכים. מתבלים בלימון, שמן זית, מלח ופלפל.'
        },
        {
            id: 6, title: 'חזה עוף עם ירקות בתנור', category: 'ארוחת ערב', cal: '420',
            protein: '48', carbs: '28', fat: '12', fiber: '6',
            ingredients: '2 חזה עוף, פלפלים צבעוניים, בטטה, קישואים, שמן זית, שום, פפריקה, כמון, מלח ופלפל',
            instructions: 'חותכים ירקות לקוביות. מתבלים עוף וירקות בשמן זית ותבלינים. מסדרים בתבנית ואופים ב-200 מעלות 35-40 דקות.'
        },
        {
            id: 7, title: 'גרנולה ביתית', category: 'חטיף בריא', cal: '220',
            protein: '7', carbs: '28', fat: '9', fiber: '4',
            ingredients: '3 כוסות שיבולת שועל, 1/2 כוס שקדים קצוצים, 1/2 כוס גרעיני חמנייה, 3 כפות דבש, 3 כפות שמן קוקוס, 1 כפית וניל, קורט מלח',
            instructions: 'מחממים תנור ל-160 מעלות. מערבבים שיבולת שועל, אגוזים וגרעינים. ממיסים דבש ושמן קוקוס ומערבבים פנימה. פורשים על תבנית ואופים 25-30 דקות תוך ערבוב כל 10 דקות. מצננים לחלוטין לפני אחסון.'
        },
        {
            id: 8, title: 'ביצים מקושקשות עם ירקות', category: 'ארוחת בוקר', cal: '280',
            protein: '22', carbs: '8', fat: '16', fiber: '3',
            ingredients: '3 ביצים, 1/2 פלפל אדום קצוץ, חופן תרד טרי, 2 כפות גבינה צפתית מפוררת, שמן זית, מלח ופלפל',
            instructions: 'מחממים מחבת עם מעט שמן זית. מאדים פלפל ותרד 2 דקות. טורפים ביצים עם מלח ופלפל ויוצקים למחבת. מערבבים על אש נמוכה עד לקרישה. פורסים גבינה צפתית מעל ומגישים חם.'
        },
        {
            id: 9, title: 'שייק ירוק לאחר אימון', category: 'שייק חלבון', cal: '310',
            protein: '32', carbs: '34', fat: '7', fiber: '5',
            ingredients: '1 בננה, 2 כוסות תרד טרי, 1 כף אבקת חלבון וניל, 1 כף חמאת שקדים, 250 מל מים קרים, קרח לפי טעם',
            instructions: 'מכניסים לבלנדר תחילה את התרד והמים וטוחנים עד לעקביות חלקה. מוסיפים בננה, אבקת חלבון וחמאת שקדים. מוסיפים קרח וטוחנים שוב. מגישים מיד לאחר האימון.'
        },
        {
            id: 10, title: 'קינואה עם ירקות צלויים', category: 'ארוחת צהריים', cal: '390',
            protein: '14', carbs: '58', fat: '10', fiber: '9',
            ingredients: '1 כוס קינואה, 1 זוקיני, 1 פלפל צהוב, 1/2 בצל סגול, עגבניות שרי, שמן זית, כורכום, כמון, עשבי תיבול טריים, לימון',
            instructions: 'מבשלים קינואה ב-2 כוסות מים 15 דקות. חותכים ירקות לקוביות, מתבלים בשמן זית, כורכום וכמון, מכניסים לתנור ב-200 מעלות 20 דקות. מערבבים קינואה עם ירקות, סוחטים לימון מעל ומפזרים עשבי תיבול.'
        },
        {
            id: 11, title: 'לחמניית שיפון עם גבינה ולוקס', category: 'ארוחת בוקר', cal: '340',
            protein: '26', carbs: '36', fat: '10', fiber: '4',
            ingredients: '1 לחמנייה שיפון מלאה, 3 פרוסות לוקס, 2 כפות גבינה שמנת דלת שומן, פרוסות מלפפון, שמיר טרי, לימון',
            instructions: 'פורסים לחמנייה לשניים ומורחים גבינה שמנת. מסדרים מעל פרוסות לוקס ומלפפון. מפזרים שמיר טרי וסוחטים מעט לימון. מגישים מיד.'
        },
        {
            id: 12, title: 'מרק עדשים כתומות', category: 'ארוחת ערב', cal: '360',
            protein: '18', carbs: '55', fat: '6', fiber: '12',
            ingredients: '1 כוס עדשים כתומות, 1 בצל, 2 שיני שום, 1 גזר, עגבנייה, כמון, כורכום, פפריקה, שמן זית, מלח, מיץ לימון',
            instructions: 'מטגנים בצל ושום בשמן זית 3 דקות. מוסיפים גזר וגבניה קצוצים ומאדים. מוסיפים עדשים, 4 כוסות מים ותבלינים. מבשלים 25 דקות. טוחנים חלקית לקבלת מרקם סמיך. מסיימים עם מיץ לימון.'
        },
        {
            id: 13, title: 'עוגת גבינה פרוטאין ללא אפייה', category: 'חטיף בריא', cal: '200',
            protein: '20', carbs: '18', fat: '5', fiber: '1',
            ingredients: '250 גר קוטג׳ 5%, 200 גר גבינת שמנת לייט, 2 כפות אבקת חלבון תות, 3 כפות דבש, 1 כפית תמצית וניל, 10 בסקוויטים לבסיס',
            instructions: 'מרסקים בסקוויטים לתחתית. טורפים קוטג׳, גבינה שמנת, אבקת חלבון, דבש וניל עד לקבלת קרם אחיד. יוצקים מעל הבסיס. מקררים לפחות 3 שעות לפני ההגשה.'
        },
        {
            id: 14, title: 'פיתה מחיטה מלאה עם עוף וחומוס', category: 'ארוחת צהריים', cal: '430',
            protein: '38', carbs: '42', fat: '12', fiber: '7',
            ingredients: '200 גר חזה עוף פרוס, 3 כפות חומוס מוכן, עגבניות, חסה, מלפפון, בצל, טחינה גולמית, לפיתה מחיטה מלאה',
            instructions: 'צולים חזה עוף על מחבת פסים עם מעט שמן זית, כמון ופלפל שחור. פורסים לרצועות. פותחים לפיתה ומורחים חומוס. מכניסים עוף וירקות טריים. מוסיפים מעט טחינה ומגישים.'
        },
        {
            id: 15, title: 'ספגטי קמח מלא עם רוטב עגבניות ביתי', category: 'ארוחת ערב', cal: '480',
            protein: '16', carbs: '72', fat: '14', fiber: '10',
            ingredients: '150 גר ספגטי קמח מלא, 4 עגבניות בשלות, 3 שיני שום, בצל, בזיליקום טרי, שמן זית, מלח, פלפל שחור, צ׳ילי שבבים',
            instructions: 'מבשלים ספגטי לפי הוראות האריזה. מטגנים בצל ושום בשמן זית 3 דקות. מוסיפים עגבניות קצוצות וצ׳ילי. מבשלים 20 דקות על אש קטנה. מערבבים עם ספגטי מסוננת. מפזרים בזיליקום טרי.'
        },
        {
            id: 16, title: 'קציצות הודו אפויות', category: 'ארוחת ערב', cal: '370',
            protein: '42', carbs: '14', fat: '14', fiber: '2',
            ingredients: '500 גר בשר הודו טחון, 1 ביצה, 2 כפות פירורי לחם, שום כתוש, פטרוזיליה, כמון, פפריקה מעושנת, מלח ופלפל',
            instructions: 'מערבבים בשר הודו עם ביצה, פירורי לחם ותבלינים. מעצבים קציצות. מסדרים על תבנית עם נייר אפייה ואופים ב-190 מעלות 22-25 דקות עד שמזהיב. מגישים עם סלט ירוק.'
        },
        {
            id: 17, title: 'יוגורט יווני עם פירות ואגוזים', category: 'חטיף בריא', cal: '240',
            protein: '18', carbs: '22', fat: '9', fiber: '3',
            ingredients: '200 גר יוגורט יווני 2%, 1/2 כוס תותים טריים, חופן אגוזי מלך, 1 כף דבש, 1/2 כפית קינמון',
            instructions: 'יוצקים יוגורט לקערה. מסדרים מעל תותים חצויים ואגוזים. מטפטפים דבש ומפזרים קינמון. מגישים מיד כחטיף עשיר בחלבון ופרוביוטיקה.'
        }
    ];
    const toAdd = defaults.filter(d => !existingIds.has(d.id));
    if (toAdd.length > 0) saveRecipes([...existing, ...toAdd]);
}

function seedDefaultUsers() {
    let users = getUsers();
    const defaultUsers = [];
    if (!users.find(u => u.username === 'admin')) {
        const admin = { username: 'admin', email: 'admin@sportzone.com', password: 'Admin1234', isAdmin: true, blocked: false, createdAt: new Date().toISOString() };
        users.unshift(admin);
        defaultUsers.push(admin);
    }
    if (!users.find(u => u.username === 'lior')) {
        const lior = { username: 'lior', email: 'lior@sportzone.com', password: 'Lior1234', isAdmin: false, blocked: false, createdAt: new Date().toISOString() };
        users.push(lior);
        defaultUsers.push(lior);
    }
    saveUsers(users);
    // שמור ב-Firebase אם לא קיים שם
    if (defaultUsers.length > 0 && typeof fbSaveUser !== 'undefined') {
        defaultUsers.forEach(u => {
            fbGetUser(u.username).then(existing => {
                if (!existing) fbSaveUser(u).catch(() => {});
            }).catch(() => {});
        });
    }
}

document.addEventListener('DOMContentLoaded', async function() {
    // סנכרון מ-Firebase לפני טעינת הדף
    if (typeof syncFromFirebase !== 'undefined') {
        try { await syncFromFirebase(); } catch(e) {}
    }
    seedDefaultUsers();
    seedDefaultRecipes();
    seedDefaultSessions();
    if (document.getElementById('sessions-grid')) renderSessions();
    if (document.getElementById('progress-history')) renderProgress();
    if (document.getElementById('food-log-list')) { renderFoodSearch(); renderFoodLog(); }
    renderNotificationBell();
    const progLink = document.getElementById('progress-link');
    if (progLink && getCurrentUser()) progLink.style.display = 'inline';
    updateHeaderAuth();
    if (document.getElementById('trainers-grid')) renderTrainers();
    if (document.getElementById('videos-grid')) renderVideos();
    seedDefaultWorkouts();
    if (document.getElementById('workouts-grid')) renderWorkoutPlans();
    if (document.getElementById('nutritionists-grid')) renderNutritionists();
    const addRecipeBtn = document.getElementById('add-recipe-btn-wrapper');
    if (addRecipeBtn && getCurrentUser()) addRecipeBtn.style.display = 'block';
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


// ==================== SESSIONS ====================

function getSessions() { return JSON.parse(localStorage.getItem('sz_sessions') || '[]'); }
function saveSessions(d) { localStorage.setItem('sz_sessions', JSON.stringify(d)); }

function seedDefaultSessions() {
    if (getSessions().length > 0) return;
    const now = new Date();
    const d1 = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
    const d2 = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
    const d3 = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    saveSessions([
        { id: 1, title: 'אימון כוח קבוצתי', trainer: 'דני לוי', type: 'אימון', date: d1.toISOString().split('T')[0], time: '18:00', zoomLink: 'https://zoom.us/j/example1', maxParticipants: 10, registered: [] },
        { id: 2, title: 'הרצאת תזונה לספורטאים', trainer: 'מיכל כהן', type: 'הדרכת תזונה', date: d2.toISOString().split('T')[0], time: '20:00', zoomLink: 'https://zoom.us/j/example2', maxParticipants: 20, registered: [] },
        { id: 3, title: 'אימון ריצה מתקדם', trainer: 'יוסי אברהם', type: 'אימון', date: d3.toISOString().split('T')[0], time: '07:00', zoomLink: 'https://zoom.us/j/example3', maxParticipants: 15, registered: [] }
    ]);
}

function renderSessions() {
    const el = document.getElementById('sessions-grid');
    if (!el) return;
    const sessions = getSessions();
    const user = getCurrentUser();
    if (sessions.length === 0) { el.innerHTML = '<p style="color:#ccc;text-align:center;">אין פגישות קרובות.</p>'; return; }
    el.innerHTML = sessions.map(s => {
        const isRegistered = user && s.registered.includes(user.username);
        const isFull = s.registered.length >= s.maxParticipants;
        const dateStr = new Date(s.date).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
        return `<div class="session-card">
            <div class="session-type-badge">${s.type === 'אימון' ? '🏋️ אימון' : '🥗 הדרכת תזונה'}</div>
            <h3>${s.title}</h3>
            <p class="session-trainer">👤 ${s.trainer}</p>
            <p class="session-date">📅 ${dateStr} | 🕐 ${s.time}</p>
            <p class="session-spots">${isFull ? '🔴 מלא' : `✅ ${s.maxParticipants - s.registered.length} מקומות פנויים`}</p>
            ${user ? (isRegistered
                ? `<a href="${s.zoomLink}" target="_blank" class="btn-primary" style="display:inline-block;margin-top:12px;">🎥 כניסה לפגישה</a>`
                : isFull ? `<button class="btn-logout" style="margin-top:12px;" disabled>מלא</button>`
                : `<button class="btn-primary" style="margin-top:12px;" onclick="registerToSession(${s.id})">הירשם לפגישה</button>`)
                : `<a href="login.html" class="btn-login" style="display:inline-block;margin-top:12px;">התחבר להרשמה</a>`}
        </div>`;
    }).join('');
}

function registerToSession(id) {
    const user = getCurrentUser();
    if (!user) { window.location.href = 'login.html'; return; }
    const sessions = getSessions();
    const idx = sessions.findIndex(s => s.id === id);
    if (idx === -1) return;
    if (sessions[idx].registered.includes(user.username)) { alert('כבר רשום לפגישה זו!'); return; }
    if (sessions[idx].registered.length >= sessions[idx].maxParticipants) { alert('הפגישה מלאה!'); return; }
    sessions[idx].registered.push(user.username);
    saveSessions(sessions);
    addNotificationToAll(`נרשמת לפגישה: ${sessions[idx].title} בתאריך ${sessions[idx].date}`);
    renderSessions();
    alert('נרשמת בהצלחה! 🎉');
}

function addSession() {
    const title = document.getElementById('session-title').value.trim();
    const trainer = document.getElementById('session-trainer').value.trim();
    const type = document.getElementById('session-type').value;
    const date = document.getElementById('session-date').value;
    const time = document.getElementById('session-time').value;
    const zoom = document.getElementById('session-zoom').value.trim();
    const max = parseInt(document.getElementById('session-max').value);
    if (!title || !trainer || !date || !time || !zoom || !max) { alert('יש למלא את כל השדות'); return; }
    const sessions = getSessions();
    const newSession = { id: Date.now(), title, trainer, type, date, time, zoomLink: zoom, maxParticipants: max, registered: [] };
    sessions.push(newSession);
    saveSessions(sessions);
    addNotificationToAll(`פגישה חדשה: ${title} בתאריך ${date} בשעה ${time}`);
    document.getElementById('session-title').value = '';
    document.getElementById('session-trainer').value = '';
    document.getElementById('session-zoom').value = '';
    document.getElementById('session-max').value = '';
    renderAdminSessions();
    alert('הפגישה נוספה בהצלחה!');
}

function deleteSession(id) {
    if (!confirm('למחוק פגישה זו?')) return;
    saveSessions(getSessions().filter(s => s.id !== id));
    renderAdminSessions();
}

function renderAdminSessions() {
    const el = document.getElementById('admin-sessions-list');
    if (!el) return;
    const sessions = getSessions();
    if (sessions.length === 0) { el.innerHTML = '<p style="color:#888;">אין פגישות.</p>'; return; }
    el.innerHTML = `<table class="users-table" style="margin-top:16px;">
        <thead><tr><th>כותרת</th><th>מאמן</th><th>תאריך</th><th>שעה</th><th>רשומים</th><th>פעולות</th></tr></thead>
        <tbody>${sessions.map(s => `<tr>
            <td>${s.title}</td><td>${s.trainer}</td><td>${s.date}</td><td>${s.time}</td>
            <td>${s.registered.length}/${s.maxParticipants}</td>
            <td><button onclick="deleteSession(${s.id})" style="background:#e74c3c;color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;">מחק</button></td>
        </tr>`).join('')}</tbody></table>`;
}

// ==================== NOTIFICATIONS ====================

function getNotifications() {
    const user = getCurrentUser();
    if (!user) return [];
    return JSON.parse(localStorage.getItem(`sz_notif_${user.username}`) || '[]');
}

function saveNotifications(notifs) {
    const user = getCurrentUser();
    if (!user) return;
    localStorage.setItem(`sz_notif_${user.username}`, JSON.stringify(notifs));
}

function addNotificationToAll(message) {
    const users = getUsers();
    const notif = { id: Date.now(), message, read: false, date: new Date().toISOString() };
    users.forEach(u => {
        const key = `sz_notif_${u.username}`;
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.unshift(notif);
        localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
    });
    renderNotificationBell();
}

function renderNotificationBell() {
    const bell = document.getElementById('notif-bell');
    if (!bell) return;
    const user = getCurrentUser();
    if (!user) { bell.style.display = 'none'; return; }
    bell.style.display = 'inline-block';
    const notifs = getNotifications();
    const unread = notifs.filter(n => !n.read).length;
    bell.innerHTML = `<span onclick="toggleNotifDropdown()" style="cursor:pointer;font-size:20px;position:relative;">
        🔔<span id="notif-count" style="display:${unread > 0 ? 'inline' : 'none'};background:#e74c3c;color:#fff;font-size:11px;border-radius:50%;padding:1px 5px;position:absolute;top:-6px;right:-8px;">${unread}</span>
    </span>
    <div id="notif-dropdown" style="display:none;position:absolute;left:0;top:36px;background:#fff;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,0.15);width:300px;z-index:1000;padding:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="color:#1a1a2e;">התרעות</strong>
            <button onclick="markAllRead()" style="background:none;border:none;color:#3498db;cursor:pointer;font-size:13px;">סמן הכל כנקרא</button>
        </div>
        ${notifs.slice(0, 5).map(n => `<div style="padding:8px;border-radius:6px;margin-bottom:6px;background:${n.read ? '#f8f9fa' : '#eaf4fb'};font-size:13px;color:#333;">
            ${n.read ? '' : '<span style="color:#3498db;font-weight:bold;">● </span>'}${n.message}
            <div style="font-size:11px;color:#aaa;margin-top:3px;">${new Date(n.date).toLocaleDateString('he-IL')}</div>
        </div>`).join('') || '<p style="color:#aaa;text-align:center;font-size:13px;">אין התרעות</p>'}
    </div>`;
}

function toggleNotifDropdown() {
    const d = document.getElementById('notif-dropdown');
    if (!d) return;
    const isOpen = d.style.display === 'block';
    d.style.display = isOpen ? 'none' : 'block';
    if (!isOpen) {
        const notifs = getNotifications().map(n => ({ ...n, read: true }));
        saveNotifications(notifs);
        setTimeout(() => { const c = document.getElementById('notif-count'); if (c) c.style.display = 'none'; }, 300);
    }
}

function markAllRead() {
    saveNotifications(getNotifications().map(n => ({ ...n, read: true })));
    renderNotificationBell();
}

// ==================== PROGRESS TRACKING ====================

function getProgress() {
    const user = getCurrentUser();
    if (!user) return [];
    return JSON.parse(localStorage.getItem(`sz_progress_${user.username}`) || '[]');
}

function saveProgress(entries) {
    const user = getCurrentUser();
    if (!user) return;
    localStorage.setItem(`sz_progress_${user.username}`, JSON.stringify(entries));
}

function addProgressEntry() {
    const weight = parseFloat(document.getElementById('prog-weight').value);
    const chest = parseFloat(document.getElementById('prog-chest').value) || null;
    const waist = parseFloat(document.getElementById('prog-waist').value) || null;
    const hips = parseFloat(document.getElementById('prog-hips').value) || null;
    const notes = document.getElementById('prog-notes').value.trim();
    if (!weight) { alert('יש להזין לפחות משקל'); return; }
    const entries = getProgress();
    const today = new Date().toISOString().split('T')[0];
    entries.unshift({ date: today, weight, chest, waist, hips, notes });
    saveProgress(entries);
    renderProgress();
    document.getElementById('prog-weight').value = '';
    document.getElementById('prog-chest').value = '';
    document.getElementById('prog-waist').value = '';
    document.getElementById('prog-hips').value = '';
    document.getElementById('prog-notes').value = '';
    alert('הנתונים נשמרו! 💪');
}

function renderProgress() {
    const el = document.getElementById('progress-history');
    if (!el) return;
    const entries = getProgress();
    if (entries.length === 0) { el.innerHTML = '<p style="color:#888;text-align:center;">אין רשומות עדיין. הוסף את הנתונים הראשונים שלך!</p>'; return; }

    // השוואה לחודש קודם
    const now = new Date();
    const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate()).toISOString().split('T')[0];
    const lastMonthEntry = entries.find(e => e.date <= monthAgo);
    const current = entries[0];

    let compareHtml = '';
    if (lastMonthEntry) {
        const diff = (current.weight - lastMonthEntry.weight).toFixed(1);
        const color = diff < 0 ? '#27ae60' : diff > 0 ? '#e74c3c' : '#888';
        const arrow = diff < 0 ? '▼' : diff > 0 ? '▲' : '—';
        compareHtml = `<div style="background:#fff;border-radius:12px;padding:20px;margin-bottom:24px;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
            <h3 style="color:#1a1a2e;margin-bottom:12px;">📊 השוואה לחודש קודם</h3>
            <div style="display:flex;gap:24px;flex-wrap:wrap;">
                <div><span style="color:#888;font-size:13px;">לפני חודש</span><br><strong>${lastMonthEntry.weight} ק"ג</strong></div>
                <div><span style="color:#888;font-size:13px;">היום</span><br><strong>${current.weight} ק"ג</strong></div>
                <div><span style="color:#888;font-size:13px;">שינוי</span><br><strong style="color:${color}">${arrow} ${Math.abs(diff)} ק"ג</strong></div>
            </div>
        </div>`;
    }

    el.innerHTML = compareHtml + `<table class="users-table">
        <thead><tr><th>תאריך</th><th>משקל</th><th>חזה</th><th>מותניים</th><th>ירכיים</th><th>הערות</th></tr></thead>
        <tbody>${entries.map(e => `<tr>
            <td>${new Date(e.date).toLocaleDateString('he-IL')}</td>
            <td>${e.weight} ק"ג</td>
            <td>${e.chest || '-'}</td><td>${e.waist || '-'}</td><td>${e.hips || '-'}</td>
            <td>${e.notes || '-'}</td>
        </tr>`).join('')}</tbody></table>`;
}

// ==================== FOOD CALORIE COUNTER ====================

const FOOD_DB = {
    'חזה עוף': 165, 'סלמון': 208, 'טונה': 116, 'ביצה': 155, 'גבינה צהובה': 402,
    'קוטג׳': 98, 'יוגורט יווני': 59, 'חלב': 42, 'אורז לבן מבושל': 130, 'פסטה מבושלת': 131,
    'לחם מלא': 247, 'קינואה מבושלת': 120, 'שיבולת שועל': 389, 'בטטה מבושלת': 86,
    'תפוח אדמה': 77, 'ברוקולי': 34, 'תרד': 23, 'גזר': 41, 'עגבנייה': 18,
    'מלפפון': 16, 'אבוקדו': 160, 'בננה': 89, 'תפוח': 52, 'תות שדה': 32,
    'אגוזי מלך': 654, 'שקדים': 579, 'חמאת בוטנים': 588, 'שמן זית': 884,
    'חומוס': 166, 'עדשים מבושלות': 116, 'שעועית שחורה': 132, 'טחינה': 595,
    'אבקת חלבון': 370, 'שוקולד מריר 85%': 598, 'דבש': 304
};

function renderFoodSearch() {
    const datalist = document.getElementById('food-datalist');
    if (!datalist) return;
    datalist.innerHTML = Object.keys(FOOD_DB).map(f => `<option value="${f}">`).join('');
}

function getTodayFoodLog() {
    const today = new Date().toISOString().split('T')[0];
    return JSON.parse(localStorage.getItem(`sz_food_log_${today}`) || '[]');
}

function saveTodayFoodLog(log) {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem(`sz_food_log_${today}`, JSON.stringify(log));
}

function addFoodItem() {
    const name = document.getElementById('food-name').value.trim();
    const grams = parseFloat(document.getElementById('food-grams').value);
    if (!name || !grams) { alert('יש להזין שם מוצר וכמות'); return; }
    const per100 = FOOD_DB[name];
    if (!per100) { alert('מוצר לא נמצא במאגר. נסה שם אחר.'); return; }
    const cal = Math.round(per100 * grams / 100);
    const log = getTodayFoodLog();
    log.push({ name, grams, cal });
    saveTodayFoodLog(log);
    renderFoodLog();
    document.getElementById('food-name').value = '';
    document.getElementById('food-grams').value = '';
}

function removeFoodItem(idx) {
    const log = getTodayFoodLog();
    log.splice(idx, 1);
    saveTodayFoodLog(log);
    renderFoodLog();
}

function renderFoodLog() {
    const el = document.getElementById('food-log-list');
    if (!el) return;
    const log = getTodayFoodLog();
    const total = log.reduce((s, i) => s + i.cal, 0);
    if (log.length === 0) { el.innerHTML = '<p style="color:#888;text-align:center;">לא הוספת אוכל עדיין היום.</p>'; document.getElementById('food-total').textContent = '0'; return; }
    el.innerHTML = `<table class="users-table"><thead><tr><th>מוצר</th><th>כמות</th><th>קלוריות</th><th></th></tr></thead><tbody>
        ${log.map((item, i) => `<tr><td>${item.name}</td><td>${item.grams}ג׳</td><td>${item.cal}</td>
        <td><button onclick="removeFoodItem(${i})" style="background:#e74c3c;color:#fff;border:none;padding:3px 8px;border-radius:4px;cursor:pointer;">✕</button></td></tr>`).join('')}
    </tbody></table>`;
    document.getElementById('food-total').textContent = total;
}

// ===== PWA SERVICE WORKER =====
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sportlszone/sw.js').catch(() => {});
}
