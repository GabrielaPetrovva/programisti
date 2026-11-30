// ===============================================================
//  Web игри – данни и генериране на страницата
//
//  ЗА ДА ДОБАВИТЕ ИГРА: добавете нов обект в масива GAMES.
//  ЗА ДА ОТБЕЛЕЖИТЕ КЛАСИРАНЕ: попълнете place: 1, 2 или 3.
//  Класираните игри винаги се показват първи – по ред 1, 2, 3,
//  с медал в ъгъла, а на подиума под името на ученика
//  се появява линк към играта му.
//  ПЛАТФОРМА: platform: 'desktop' (компютър), 'mobile' (телефон)
//  или 'both' (компютър и телефон).
// ===============================================================

// Класиране от състезанието
const PODIUM = [
    { place: 1, name: 'Веселин Стоянов' },
    { place: 2, name: 'Венцислав Колев' },
    { place: 3, name: 'Калоян Георгиев' }
];

// Списък с игрите
const GAMES = [
    {
        title: 'FLIPOUT',
        author: 'Веселин Стоянов, XII "A"',                       // попълнете името на създателя
        place: 1,                      // 1, 2, 3 или null (некласирана)
        url: 'https://flipout97.web.app/',
        image: 'https://flipout97.web.app/og-image.png',
        description: 'Бърза аркадна игра, в която гравитацията се обръща и горе става долу. ' +
                     'Събирай енергийни ядра и кристали, трупай комбота и използвай умения като двоен скок, ' +
                     'забавяне на времето и фантом. Играе се онлайн с приятели, срещу ботове или в сюжетен режим.',
        platform: 'both'            // 'desktop', 'mobile' или 'both'
    },
    {
    title: '10 SECONDS AGO',
    author: 'Даниел Константинов, X "A"',            // името на създателя
    place: null,           // 1, 2, 3 или null
    url: 'https://10secondsago-2026.vercel.app/',
    image: '../images/10-seconds-ago.png',   // скрийншот от играта
    description: 'Логическа игра с времева примка: всеки опит трае само 10 секунди, след което ' +
                 'времето се превърта, а холограма повтаря предишните ти действия. ' +
                 'Изгради отбор от клонинги на миналите си опити и намери начин да отвориш вратата.',
    platform: 'desktop'    // 'desktop', 'mobile' или 'both'
},
    {
        title: 'NEON RUSH',
        author: 'Венцислав Колев, XII "A"',          // попълнете името на създателя
        place: 2,                          // 1, 2, 3 или null
        url: 'https://neon-rush-game-2211d.web.app/',
        image: '../images/neon-rush.png',     // скрийншот от играта
        description: '3D арена със светлинни мотори: моторът ти не спира и оставя след себе си стена от светлина. ' +
                     'Удариш ли стена, ръба на арената или препятствие, изгаряш. Последният оцелял печели рунда, а мачът е 5 рунда. ' +
                     'Ползвай турбо, дрифт и бонуси, пази се от лава и огнени струи. Играе се срещу ботове или с приятели по LAN.',
        platform: 'desktop'                   // 'desktop', 'mobile' или 'both'
    },
    // {
    //     title: 'Име на играта',
    //     author: 'Име Фамилия',
    //     place: 1,
    //     url: 'https://....web.app/',
    //     image: '../images/....png',
    //     description: 'Кратко описание...',
    //     platform: 'both'
    // }
];

const PLACE_LABELS = { 1: 'Първо място', 2: 'Второ място', 3: 'Трето място' };
const MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' };

// Платформи – и двете иконки се показват винаги:
// поддържаната свети, а неподдържаната е избледняла и зачеркната
const PLATFORM_LIST = [
    { key: 'desktop', icon: 'fa-desktop',              label: 'Компютър' },
    { key: 'mobile',  icon: 'fa-mobile-screen-button', label: 'Телефон' }
];

function renderPlatforms(platform) {
    return PLATFORM_LIST.map(p => {
        const supported = platform === 'both' || platform === p.key;
        const state = supported ? 'is-supported' : 'is-unsupported';
        const hint = supported ? `Работи на ${p.label.toLowerCase()}` : `Не работи на ${p.label.toLowerCase()}`;
        return `<span class="platform-item ${state}" title="${hint}">
                    <i class="fa-solid ${p.icon}" aria-hidden="true"></i>
                    <span class="platform-label">${p.label}</span>
                    <span class="sr-only">${supported ? '' : '(не се поддържа)'}</span>
                </span>`;
    }).join('');
}

// Защита при вмъкване на текст в HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text ?? '';
    return div.innerHTML;
}

function initials(name) {
    return name.split(' ').filter(Boolean).map(part => part[0]).join('').slice(0, 2).toUpperCase();
}

// Класираните игри първи (1, 2, 3), след тях останалите в реда, в който са записани
function sortedGames() {
    return GAMES
        .map((game, index) => ({ game, index }))
        .sort((a, b) => {
            const pa = a.game.place || Infinity;
            const pb = b.game.place || Infinity;
            return pa !== pb ? pa - pb : a.index - b.index;
        })
        .map(item => item.game);
}

// Подиум: подреждаме 2 – 1 – 3, за да е първият в средата
function renderPodium() {
    const podium = document.getElementById('podium');
    if (!podium) return;

    podium.innerHTML = [2, 1, 3].map(place => {
        const winner = PODIUM.find(p => p.place === place);
        if (!winner) return '';

        const game = GAMES.find(g => g.place === place);
        const gameLink = game
            ? `<a href="${escapeHtml(game.url)}" target="_blank" rel="noopener" class="podium-game">
                   <i class="fa-solid fa-gamepad"></i> ${escapeHtml(game.title)}
               </a>`
            : '';

        return `
            <div class="podium-place place-${place}" aria-label="${PLACE_LABELS[place]}: ${escapeHtml(winner.name)}">
                <div class="podium-person">
                    <div class="podium-avatar">${escapeHtml(initials(winner.name))}</div>
                    <div class="podium-name">${escapeHtml(winner.name)}</div>
                    ${gameLink}
                </div>
                <div class="podium-step">
                    <span class="podium-medal" aria-hidden="true">${MEDALS[place]}</span>
                    <span class="podium-number">${place}</span>
                </div>
            </div>`;
    }).join('');
}

// Карти на игрите
function renderGames() {
    const container = document.getElementById('games-container');
    if (!container) return;

    if (GAMES.length === 0) {
        container.innerHTML = `
            <div class="games-empty">
                <i class="fa-solid fa-gamepad"></i>
                <p>Игрите скоро ще бъдат публикувани.</p>
            </div>`;
        return;
    }

    // При една игра картата се показва хоризонтално, за да запълни реда
    container.classList.toggle('single', GAMES.length === 1);

    container.innerHTML = sortedGames().map(game => {
        const medal = MEDALS[game.place]
            ? `<span class="game-medal place-${game.place}" title="${PLACE_LABELS[game.place]}"
                     aria-label="${PLACE_LABELS[game.place]}">${MEDALS[game.place]}</span>`
            : '';
        const author = game.author
            ? `<div class="game-author">
                   <span class="game-author-text">
                       <span class="game-author-label">Създател</span>
                       <span class="game-author-name">${escapeHtml(game.author)}</span>
                   </span>
               </div>`
            : '';

        return `
            <article class="game-card${game.place ? ' is-winner place-' + game.place : ''}">
                <div class="game-media">
                    <span class="game-media-fallback" aria-hidden="true">${escapeHtml(game.title)}</span>
                    <img src="${escapeHtml(game.image)}" alt="${escapeHtml(game.title)}" loading="lazy"
                         onerror="this.remove()">
                    ${medal}
                </div>
                <div class="game-body">
                    <h3 class="game-title">${escapeHtml(game.title)}</h3>
                    ${author}
                    <p class="game-description">${escapeHtml(game.description)}</p>
                    <div class="game-platforms" aria-label="Платформа">${renderPlatforms(game.platform)}</div>
                    <a href="${escapeHtml(game.url)}" target="_blank" rel="noopener" class="play-button">
                        <i class="fa-solid fa-play"></i> Играй
                    </a>
                </div>
            </article>`;
    }).join('');
}

// Появяване на елементите при скрол
function initScrollReveal() {
    const items = document.querySelectorAll(
        '.ranking-section .section-head, .podium-stage, .games-section .section-head, .games-section .game-card, .games-coming-soon'
    );

    // Картите излизат една след друга
    document.querySelectorAll('.games-section .game-card').forEach((card, index) => {
        card.style.setProperty('--reveal-delay', `${(index % 3) * 0.15}s`);
    });

    items.forEach(item => item.classList.add('reveal'));

    // Стари браузъри без IntersectionObserver – показваме всичко веднага
    if (!('IntersectionObserver' in window)) {
        items.forEach(item => item.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);   // анимира се само веднъж
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach(item => observer.observe(item));
}

document.addEventListener('DOMContentLoaded', () => {
    renderPodium();
    renderGames();
    initScrollReveal();
});