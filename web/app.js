const SAMPLE = [
    { id: 101, name: 'Ahmed Hassan', skills: 85, test: 78, experience: 4, english: 80 },
    { id: 102, name: 'Mona Adel', skills: 92, test: 88, experience: 6, english: 90 },
    { id: 103, name: 'Omar Khaled', skills: 70, test: 65, experience: 2, english: 75 },
    { id: 104, name: 'Sara Mahmoud', skills: 88, test: 91, experience: 5, english: 85 },
    { id: 105, name: 'Youssef Ali', skills: 60, test: 72, experience: 1, english: 70 },
    { id: 106, name: 'Nour Ibrahim', skills: 95, test: 84, experience: 8, english: 88 },
    { id: 107, name: 'Karim Mostafa', skills: 78, test: 80, experience: 3, english: 65 },
    { id: 108, name: 'Hana Tarek', skills: 82, test: 95, experience: 4, english: 92 },
    { id: 109, name: 'Mostafa Samir', skills: 66, test: 58, experience: 7, english: 60 },
    { id: 110, name: 'Laila Fathy', skills: 90, test: 76, experience: 5, english: 95 }
];

const PAGES = {
    overview: ['Overview', 'A quick look at all your applicants'],
    applicants: ['Applicants', 'Add, edit and manage everyone who applied'],
    ranking: ['Ranking', 'Applicants ordered from the highest Final Score'],
    find: ['Find Applicant', 'Look up any applicant by their ID'],
    performance: ['Performance', 'How fast each algorithm sorts and searches']
};

const ALGORITHMS = {
    merge: 'Merge Sort',
    quick: 'Quick Sort',
    insertion: 'Insertion Sort'
};

const COLORS = ['#0f766e', '#2563eb', '#7c3aed', '#db2777', '#ea580c', '#0891b2', '#4f46e5', '#16a34a'];

const ICONS = {
    view: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.8c1.9.6 3.1 2.3 3.5 5.2"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
    empty: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M17 8h5M19.5 5.5v5"/></svg>'
};

let applicants = loadData();
let algorithm = 'merge';
let editId = null;

function loadData() {
    let saved = localStorage.getItem('rankwise');
    if (saved)
        return JSON.parse(saved);

    let list = [];
    for (let i = 0; i < SAMPLE.length; i++) {
        let a = Object.assign({}, SAMPLE[i]);
        a.score = calcScore(a);
        list.push(a);
    }
    return list;
}

function saveData() {
    localStorage.setItem('rankwise', JSON.stringify(applicants));
}

function round(n) {
    return Number(n).toFixed(1);
}

function years(n) {
    if (n == 1)
        return '1 yr';
    return n + ' yrs';
}

function getLevel(score) {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Average';
    return 'Weak';
}

function badge(score) {
    let level = getLevel(score);
    return `<span class="badge ${level.toLowerCase()}">${level}</span>`;
}

function initials(name) {
    let parts = name.trim().split(' ');
    let text = parts[0][0];
    if (parts.length > 1)
        text += parts[1][0];
    return text.toUpperCase();
}

function avatar(a, size) {
    let color = COLORS[a.id % COLORS.length];
    return `<span class="avatar ${size || ''}" style="background:${color}">${initials(a.name)}</span>`;
}

function getRanked() {
    let list = applicants.slice();
    mergeSort(list, 0, list.length - 1);
    return list;
}

function getRank(id) {
    let list = getRanked();
    for (let i = 0; i < list.length; i++) {
        if (list[i].id == id)
            return i + 1;
    }
    return 0;
}

function sortBy(name) {
    let list = applicants.slice();
    if (name == 'merge')
        mergeSort(list, 0, list.length - 1);
    else if (name == 'quick')
        quickSort(list, 0, list.length - 1);
    else
        insertionSort(list, list.length);
    return list;
}

function showPage(name) {
    let pages = document.querySelectorAll('.page');
    for (let i = 0; i < pages.length; i++)
        pages[i].classList.remove('active');

    let items = document.querySelectorAll('.menu-item');
    for (let i = 0; i < items.length; i++)
        items[i].classList.remove('active');

    document.getElementById('page-' + name).classList.add('active');
    document.getElementById('nav-' + name).classList.add('active');
    document.getElementById('page-title').textContent = PAGES[name][0];
    document.getElementById('page-sub').textContent = PAGES[name][1];
    location.hash = name;

    renderAll();
    window.scrollTo(0, 0);
}

function renderAll() {
    document.getElementById('nav-count').textContent = applicants.length;
    renderOverview();
    renderApplicants();
    renderRanking();
    renderSuggest();
}

function emptyState(text) {
    return `
        <div class="empty">
            ${ICONS.empty}
            <b>No applicants yet</b>
            <p>${text}</p>
            <button class="btn btn-primary btn-sm" onclick="openForm()">Add Applicant</button>
        </div>`;
}

function personRow(a, right) {
    return `
        <div class="person" onclick="openProfile(${a.id})">
            ${avatar(a)}
            <div class="person-info">
                <b>${a.name}</b>
                <span>ID ${a.id}</span>
            </div>
            ${right}
        </div>`;
}

function renderOverview() {
    let ranked = getRanked();
    let total = ranked.length;
    let sum = 0;
    let shortlisted = 0;

    for (let i = 0; i < total; i++) {
        sum += ranked[i].score;
        if (ranked[i].score >= 75)
            shortlisted++;
    }

    let average = total ? sum / total : 0;
    let best = total ? ranked[0] : null;

    document.getElementById('kpis').innerHTML = `
        <div class="kpi">
            <span class="kpi-icon c1">${ICONS.users}</span>
            <div><p>Total Applicants</p><b>${total}</b></div>
        </div>
        <div class="kpi">
            <span class="kpi-icon c2">${ICONS.star}</span>
            <div><p>Highest Score</p><b>${best ? round(best.score) : '-'}</b><small>${best ? best.name : ''}</small></div>
        </div>
        <div class="kpi">
            <span class="kpi-icon c3">${ICONS.chart}</span>
            <div><p>Average Score</p><b>${round(average)}</b></div>
        </div>
        <div class="kpi">
            <span class="kpi-icon c4">${ICONS.check}</span>
            <div><p>Shortlisted</p><b>${shortlisted}</b><small>score 75 or more</small></div>
        </div>`;

    if (total == 0) {
        document.getElementById('top-list').innerHTML = emptyState('Add your first applicant to see the top candidates.');
        document.getElementById('distribution').innerHTML = '<p class="muted">No data yet.</p>';
        document.getElementById('recent-list').innerHTML = '<p class="muted">No data yet.</p>';
        return;
    }

    let top = '';
    for (let i = 0; i < total && i < 5; i++) {
        let a = ranked[i];
        top += personRow(a, `<span class="rank-num r${i + 1}">#${i + 1}</span><span class="score">${round(a.score)}</span>`);
    }
    document.getElementById('top-list').innerHTML = top;

    let groups = [
        ['90 - 100', 90, 101],
        ['80 - 89', 80, 90],
        ['70 - 79', 70, 80],
        ['60 - 69', 60, 70],
        ['Below 60', 0, 60]
    ];
    let bars = '';
    for (let g = 0; g < groups.length; g++) {
        let count = 0;
        for (let i = 0; i < total; i++) {
            if (ranked[i].score >= groups[g][1] && ranked[i].score < groups[g][2])
                count++;
        }
        let width = (count / total) * 100;
        bars += `
            <div class="dist-row">
                <span>${groups[g][0]}</span>
                <div class="dist-bar"><i class="d${g}" style="width:${width}%"></i></div>
                <b>${count}</b>
            </div>`;
    }
    document.getElementById('distribution').innerHTML = bars;

    let recent = '';
    for (let i = applicants.length - 1; i >= 0 && i >= applicants.length - 4; i--) {
        let a = applicants[i];
        recent += personRow(a, badge(a.score) + `<span class="score">${round(a.score)}</span>`);
    }
    document.getElementById('recent-list').innerHTML = recent;
}

function renderApplicants() {
    let text = document.getElementById('filter').value.trim().toLowerCase();
    let list = [];

    if (text == '') {
        list = applicants;
    } else if (!isNaN(text)) {
        let index = binarySearch(applicants, applicants.length, Number(text));
        if (index != -1)
            list = [applicants[index]];
    } else {
        for (let i = 0; i < applicants.length; i++) {
            if (applicants[i].name.toLowerCase().includes(text))
                list.push(applicants[i]);
        }
    }

    document.getElementById('result-count').textContent = `${list.length} of ${applicants.length} applicants`;

    if (applicants.length == 0) {
        document.getElementById('applicants-table').innerHTML = emptyState('Click "Add Applicant" to start.');
        return;
    }
    if (list.length == 0) {
        document.getElementById('applicants-table').innerHTML = `<div class="empty"><b>No results</b><p>No applicant matches "${text}".</p></div>`;
        return;
    }

    let rows = '';
    for (let i = 0; i < list.length; i++) {
        let a = list[i];
        rows += `
            <tr onclick="openProfile(${a.id})">
                <td><div class="cell-person">${avatar(a)}<div><b>${a.name}</b><span>ID ${a.id}</span></div></div></td>
                <td>${a.skills}</td>
                <td>${a.test}</td>
                <td>${years(a.experience)}</td>
                <td>${a.english}</td>
                <td><b class="score">${round(a.score)}</b></td>
                <td>${badge(a.score)}</td>
                <td class="actions">
                    <button class="icon-btn" title="View" onclick="event.stopPropagation(); openProfile(${a.id})">${ICONS.view}</button>
                    <button class="icon-btn" title="Edit" onclick="event.stopPropagation(); openForm(${a.id})">${ICONS.edit}</button>
                    <button class="icon-btn danger" title="Delete" onclick="event.stopPropagation(); askDelete(${a.id})">${ICONS.trash}</button>
                </td>
            </tr>`;
    }

    document.getElementById('applicants-table').innerHTML = `
        <table>
            <thead>
                <tr><th>Applicant</th><th>Skills</th><th>Test</th><th>Experience</th><th>English</th><th>Final Score</th><th>Level</th><th></th></tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>`;
}

function setAlgorithm(name) {
    algorithm = name;
    let keys = Object.keys(ALGORITHMS);
    for (let i = 0; i < keys.length; i++)
        document.getElementById('algo-' + keys[i]).classList.toggle('active', keys[i] == name);
    renderRanking();
    showToast(`Ranked with ${ALGORITHMS[name]}`);
}

function renderRanking() {
    let list = sortBy(algorithm);

    document.getElementById('rank-info').innerHTML =
        `${ICONS.check} <span><b>${list.length}</b> applicants ranked using <b>${ALGORITHMS[algorithm]}</b>, highest score first.</span>`;

    if (list.length == 0) {
        document.getElementById('podium').innerHTML = '';
        document.getElementById('ranking-table').innerHTML = emptyState('Add applicants to build the ranking.');
        return;
    }

    let podium = '';
    let places = [1, 0, 2];
    for (let p = 0; p < places.length; p++) {
        let i = places[p];
        if (i >= list.length) continue;
        let a = list[i];
        podium += `
            <div class="place place-${i + 1}" onclick="openProfile(${a.id})">
                <span class="medal">${i + 1}</span>
                ${avatar(a, 'big')}
                <b>${a.name}</b>
                <span class="muted">ID ${a.id}</span>
                <div class="place-score">${round(a.score)}</div>
            </div>`;
    }
    document.getElementById('podium').innerHTML = podium;

    let rows = '';
    for (let i = 0; i < list.length; i++) {
        let a = list[i];
        rows += `
            <tr onclick="openProfile(${a.id})">
                <td><span class="rank-num r${i + 1}">#${i + 1}</span></td>
                <td><div class="cell-person">${avatar(a)}<div><b>${a.name}</b><span>ID ${a.id}</span></div></div></td>
                <td class="bar-cell"><div class="progress"><i style="width:${a.score}%"></i></div></td>
                <td><b class="score">${round(a.score)}</b></td>
                <td>${badge(a.score)}</td>
            </tr>`;
    }

    document.getElementById('ranking-table').innerHTML = `
        <table>
            <thead><tr><th>Rank</th><th>Applicant</th><th>Score</th><th></th><th>Level</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>`;
}

function exportRanking() {
    let list = sortBy(algorithm);
    let text = 'Rank,ID,Name,Skills,Test,Experience,English,Final Score\n';

    for (let i = 0; i < list.length; i++) {
        let a = list[i];
        text += `${i + 1},${a.id},${a.name},${a.skills},${a.test},${a.experience},${a.english},${round(a.score)}\n`;
    }

    let link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(text);
    link.download = 'ranking.csv';
    link.click();
    showToast('Ranking exported as ranking.csv');
}

function renderSuggest() {
    let html = '';
    for (let i = 0; i < applicants.length && i < 5; i++)
        html += `<button class="chip" onclick="quickFind(${applicants[i].id})">${applicants[i].id}</button>`;
    document.getElementById('suggest').innerHTML = html ? '<span>Try:</span>' + html : '';
}

function quickFind(id) {
    document.getElementById('find-id').value = id;
    findApplicant();
}

function countSteps(id) {
    let low = 0;
    let high = applicants.length - 1;
    let steps = 0;

    while (low <= high) {
        steps++;
        let mid = low + Math.floor((high - low) / 2);

        if (applicants[mid].id == id)
            return steps;
        else if (applicants[mid].id < id)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return steps;
}

function findApplicant() {
    let value = document.getElementById('find-id').value;
    let box = document.getElementById('find-result');

    if (value == '') {
        box.innerHTML = '';
        return;
    }

    let id = Number(value);
    let index = binarySearch(applicants, applicants.length, id);
    let steps = countSteps(id);

    if (index == -1) {
        box.innerHTML = `
            <div class="card not-found">
                <b>No applicant with ID ${id}</b>
                <p class="muted">Binary Search checked ${steps} applicants and did not find this ID.</p>
            </div>`;
        return;
    }

    let a = applicants[index];
    box.innerHTML = `
        <div class="card found">
            <div class="found-top">
                ${avatar(a, 'big')}
                <div class="found-name">
                    <h2>${a.name}</h2>
                    <p class="muted">ID ${a.id} · Rank #${getRank(a.id)} of ${applicants.length}</p>
                </div>
                <div class="found-score">
                    <b>${round(a.score)}</b>
                    ${badge(a.score)}
                </div>
            </div>
            ${criteriaHTML(a)}
            <div class="found-foot">
                <span>${ICONS.check} Found in <b>${steps}</b> ${steps == 1 ? 'step' : 'steps'} with Binary Search · Linear Search would need <b>${index + 1}</b></span>
                <div>
                    <button class="btn btn-light btn-sm" onclick="openForm(${a.id})">Edit</button>
                    <button class="btn btn-primary btn-sm" onclick="openProfile(${a.id})">View profile</button>
                </div>
            </div>
        </div>`;
}

function criteriaHTML(a) {
    let exp = a.experience * 10;
    if (exp > 100)
        exp = 100;

    let items = [
        ['Technical Skills', a.skills, a.skills, 0.4, 'c1'],
        ['Test Score', a.test, a.test, 0.3, 'c2'],
        ['Experience', years(a.experience), exp, 0.2, 'c3'],
        ['English Level', a.english, a.english, 0.1, 'c4']
    ];

    let html = '<div class="criteria">';
    for (let i = 0; i < items.length; i++) {
        let c = items[i];
        html += `
            <div class="criterion">
                <div class="criterion-top">
                    <span>${c[0]} <small>${c[3] * 100}%</small></span>
                    <b>${c[1]}</b>
                </div>
                <div class="progress"><i class="${c[4]}" style="width:${c[2]}%"></i></div>
                <small class="muted">adds ${round(c[2] * c[3])} points</small>
            </div>`;
    }
    return html + '</div>';
}

function openProfile(id) {
    let index = binarySearch(applicants, applicants.length, id);
    if (index == -1) return;
    let a = applicants[index];

    document.getElementById('profile-body').innerHTML = `
        <div class="modal-head">
            <h3>Applicant Profile</h3>
            <button class="icon-btn" onclick="closeModal('profile-modal')"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="profile-top">
            ${avatar(a, 'big')}
            <div>
                <h2>${a.name}</h2>
                <p class="muted">ID ${a.id} · Rank #${getRank(a.id)} of ${applicants.length}</p>
            </div>
            <div class="ring" style="--p:${a.score}"><b>${round(a.score)}</b></div>
        </div>
        <div class="profile-level">${badge(a.score)}</div>
        ${criteriaHTML(a)}
        <div class="modal-foot">
            <button class="btn btn-danger-light" onclick="closeModal('profile-modal'); askDelete(${a.id})">Delete</button>
            <button class="btn btn-primary" onclick="closeModal('profile-modal'); openForm(${a.id})">Edit Applicant</button>
        </div>`;

    openModal('profile-modal');
}

function openForm(id) {
    editId = id || null;
    let a;

    if (editId) {
        a = applicants[binarySearch(applicants, applicants.length, editId)];
        document.getElementById('form-title').textContent = 'Edit Applicant';
    } else {
        let nextId = applicants.length ? applicants[applicants.length - 1].id + 1 : 101;
        a = { id: nextId, name: '', skills: '', test: '', experience: '', english: '' };
        document.getElementById('form-title').textContent = 'Add Applicant';
    }

    document.getElementById('f-name').value = a.name;
    document.getElementById('f-id').value = a.id;
    document.getElementById('f-id').disabled = editId != null;
    document.getElementById('f-skills').value = a.skills;
    document.getElementById('f-test').value = a.test;
    document.getElementById('f-experience').value = a.experience;
    document.getElementById('f-english').value = a.english;
    document.getElementById('f-error').textContent = '';

    updatePreview();
    openModal('form-modal');
    setTimeout(() => document.getElementById('f-name').focus(), 100);
}

function readForm() {
    return {
        id: Number(document.getElementById('f-id').value),
        name: document.getElementById('f-name').value.trim(),
        skills: Number(document.getElementById('f-skills').value),
        test: Number(document.getElementById('f-test').value),
        experience: Number(document.getElementById('f-experience').value),
        english: Number(document.getElementById('f-english').value)
    };
}

function updatePreview() {
    let a = readForm();
    let score = calcScore(a);
    document.getElementById('f-score').textContent = round(score);
    document.getElementById('f-ring').style.setProperty('--p', score);
    document.getElementById('f-level').className = 'badge ' + getLevel(score).toLowerCase();
    document.getElementById('f-level').textContent = getLevel(score);
}

function checkForm(a) {
    let fields = ['f-skills', 'f-test', 'f-experience', 'f-english'];
    for (let i = 0; i < fields.length; i++) {
        if (document.getElementById(fields[i]).value == '')
            return 'Please fill in all the scores.';
    }

    if (a.name == '') return 'Please enter the applicant name.';
    if (!a.id || a.id < 1) return 'Applicant ID must be a positive number.';
    if (editId == null && binarySearch(applicants, applicants.length, a.id) != -1) return `ID ${a.id} is already used by another applicant.`;
    if (a.skills < 0 || a.skills > 100) return 'Technical Skills must be between 0 and 100.';
    if (a.test < 0 || a.test > 100) return 'Test Score must be between 0 and 100.';
    if (a.experience < 0 || a.experience > 40) return 'Experience must be between 0 and 40 years.';
    if (a.english < 0 || a.english > 100) return 'English Level must be between 0 and 100.';
    return '';
}

function saveApplicant() {
    let a = readForm();
    let error = checkForm(a);
    if (error != '') {
        document.getElementById('f-error').textContent = error;
        return;
    }

    a.score = calcScore(a);

    if (editId == null) {
        applicants.push(a);
        insertionSortById(applicants, applicants.length);
        showToast(`${a.name} added · Rank #${getRank(a.id)}`);
    } else {
        let index = binarySearch(applicants, applicants.length, editId);
        applicants[index] = a;
        showToast(`${a.name} updated · Rank #${getRank(a.id)}`);
    }

    saveData();
    closeModal('form-modal');
    renderAll();
}

function askDelete(id) {
    let a = applicants[binarySearch(applicants, applicants.length, id)];
    document.getElementById('confirm-title').textContent = 'Delete applicant?';
    document.getElementById('confirm-text').textContent = `${a.name} (ID ${a.id}) will be removed. This cannot be undone.`;
    document.getElementById('confirm-btn').textContent = 'Delete';
    document.getElementById('confirm-btn').onclick = function () {
        deleteApplicant(id);
    };
    openModal('confirm-modal');
}

function deleteApplicant(id) {
    let index = binarySearch(applicants, applicants.length, id);
    if (index == -1) return;

    let name = applicants[index].name;
    for (let i = index; i < applicants.length - 1; i++)
        applicants[i] = applicants[i + 1];
    applicants.length--;

    saveData();
    closeModal('confirm-modal');
    document.getElementById('find-result').innerHTML = '';
    renderAll();
    showToast(`${name} deleted`);
}

function askReset() {
    document.getElementById('confirm-title').textContent = 'Reset sample data?';
    document.getElementById('confirm-text').textContent = 'All current applicants will be replaced with the 10 sample applicants.';
    document.getElementById('confirm-btn').textContent = 'Reset';
    document.getElementById('confirm-btn').onclick = function () {
        localStorage.removeItem('rankwise');
        applicants = loadData();
        saveData();
        closeModal('confirm-modal');
        renderAll();
        showToast('Sample data restored');
    };
    openModal('confirm-modal');
}

function openModal(id) {
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
}

function showToast(text) {
    let toast = document.getElementById('toast');
    toast.innerHTML = ICONS.check + text;
    toast.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function fillRandom(size) {
    let list = [];
    for (let i = 0; i < size; i++) {
        let a = {
            id: i + 1,
            name: 'Applicant',
            skills: Math.floor(Math.random() * 101),
            test: Math.floor(Math.random() * 101),
            experience: Math.floor(Math.random() * 11),
            english: Math.floor(Math.random() * 101)
        };
        a.score = calcScore(a);
        list.push(a);
    }
    return list;
}

function timeSort(type, data) {
    let copy = data.slice();
    let start = performance.now();

    if (type == 'merge')
        mergeSort(copy, 0, copy.length - 1);
    else if (type == 'quick')
        quickSort(copy, 0, copy.length - 1);
    else
        insertionSort(copy, copy.length);

    return performance.now() - start;
}

function timeSearch(type, data) {
    let start = performance.now();

    for (let id = 1; id <= data.length; id++) {
        if (type == 'linear')
            linearSearch(data, data.length, id);
        else
            binarySearch(data, data.length, id);
    }

    return performance.now() - start;
}

function ratio(a, b) {
    if (b < 0.01)
        b = 0.01;
    return Math.round(a / b);
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function chartHTML(results, names) {
    let max = 0;
    for (let r = 0; r < results.length; r++) {
        for (let n = 0; n < names.length; n++) {
            if (results[r][names[n]] > max)
                max = results[r][names[n]];
        }
    }

    if (max == 0)
        max = 1;

    let html = '';
    for (let r = 0; r < results.length; r++) {
        let bars = '';
        for (let n = 0; n < names.length; n++) {
            let t = results[r][names[n]];
            let height = (t / max) * 100;
            if (height < 2) height = 2;
            bars += `<div class="column"><span>${t.toFixed(1)}</span><i class="c-${names[n]}" style="height:${height}%"></i></div>`;
        }
        html += `<div class="group"><div class="columns">${bars}</div><p>${results[r].size.toLocaleString()}</p></div>`;
    }
    return html;
}

async function runComparison() {
    let button = document.getElementById('run-btn');
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span> Running...';
    document.getElementById('summary').innerHTML = '';

    let sizes = [1000, 5000, 10000];
    let sortResults = [];
    let searchResults = [];

    for (let s = 0; s < sizes.length; s++) {
        await wait(50);
        let data = fillRandom(sizes[s]);

        sortResults.push({
            size: sizes[s],
            merge: timeSort('merge', data),
            quick: timeSort('quick', data),
            insertion: timeSort('insertion', data)
        });

        searchResults.push({
            size: sizes[s],
            linear: timeSearch('linear', data),
            binary: timeSearch('binary', data)
        });

        document.getElementById('sort-chart').innerHTML = chartHTML(sortResults, ['merge', 'quick', 'insertion']);
        document.getElementById('search-chart').innerHTML = chartHTML(searchResults, ['linear', 'binary']);
    }

    let big = sortResults[2];
    let fastest = big.merge < big.quick ? 'Merge Sort' : 'Quick Sort';
    let fastTime = Math.min(big.merge, big.quick);
    let search = searchResults[2];

    document.getElementById('summary').innerHTML = `
        <div class="sum-card">
            <p>Fastest sorting</p>
            <b>${fastest}</b>
            <span>${fastTime.toFixed(1)} ms for 10,000 applicants</span>
        </div>
        <div class="sum-card">
            <p>Insertion Sort on big data</p>
            <b>${ratio(big.insertion, fastTime)}× slower</b>
            <span>than ${fastest} at 10,000 applicants</span>
        </div>
        <div class="sum-card">
            <p>Binary vs Linear Search</p>
            <b>${ratio(search.linear, search.binary)}× faster</b>
            <span>Binary Search at 10,000 applicants</span>
        </div>`;

    button.disabled = false;
    button.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Run Again';
}

document.addEventListener('keydown', function (e) {
    if (e.key == 'Escape') {
        closeModal('form-modal');
        closeModal('profile-modal');
        closeModal('confirm-modal');
    }
});

let overlays = document.querySelectorAll('.overlay');
for (let i = 0; i < overlays.length; i++) {
    overlays[i].addEventListener('click', function (e) {
        if (e.target == overlays[i])
            closeModal(overlays[i].id);
    });
}

document.getElementById('sort-chart').innerHTML = '<p class="chart-empty">Click "Run Comparison" to see the results.</p>';
document.getElementById('search-chart').innerHTML = '<p class="chart-empty">Click "Run Comparison" to see the results.</p>';
saveData();

window.addEventListener('hashchange', function () {
    let name = location.hash.replace('#', '');
    if (PAGES[name])
        showPage(name);
});

let startPage = location.hash.replace('#', '');
if (PAGES[startPage])
    showPage(startPage);
else
    renderAll();
