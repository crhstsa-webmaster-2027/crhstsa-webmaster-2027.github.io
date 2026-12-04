/*** GAMIFICATION & PROGRESS TRACKING ***/

// Retrieve saved module states from localStorage (persists across index.html and modules.html)
let completedModules = JSON.parse(localStorage.getItem('synapseModules')) || [false, false, false];

const updateDashboard = () => {
    const count = completedModules.filter(Boolean).length;
    const xp = count * 100;
    const ranks = ['AI Novice', 'Prompt Apprentice', 'Neural Explorer', 'AI Scholar'];

    if (document.getElementById('xp-display')) {
        document.getElementById('xp-display').textContent = `${xp} XP`;
        document.getElementById('rank-display').textContent = ranks[count];
        document.getElementById('completed-display').textContent = `${count} / 3`;
        document.getElementById('progress-fill').style.width = `${(count / 3) * 100}%`;

        completedModules.forEach((done, idx) => {
            const badge = document.getElementById(`badge-${idx}`);
            if (badge && done) {
                badge.classList.add('unlocked');
            }
        });
    }

    document.querySelectorAll('.complete-btn').forEach((btn) => {
        const idx = Number(btn.getAttribute('data-module'));
        if (completedModules[idx]) {
            btn.textContent = 'Completed (+100 XP Earned)';
            btn.style.backgroundColor = 'var(--darkGreen)';
            btn.style.color = 'white';
        }
    });
};

// Handle module completion buttons on modules.html
document.querySelectorAll('.complete-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-module'));
        completedModules[idx] = true;
        localStorage.setItem('synapseModules', JSON.stringify(completedModules));
        updateDashboard();
    });
});

// Live R-C-T-C prompt builder on modules.html
const topicInput = document.getElementById('topic-input');
if (topicInput) {
    topicInput.addEventListener('input', (e) => {
        const topic = e.target.value.trim();
        const output = document.getElementById('generated-prompt');
        if (topic) {
            output.innerHTML = `<b>Generated R-C-T-C Prompt:</b> "Act as a high school tutor. I am studying <b>${topic}</b>. Quiz me with 3 conceptual questions one at a time, and wait for my response before explaining the answer."`;
        } else {
            output.innerHTML = '<i>Type a topic above to generate an ethical study prompt!</i>';
        }
    });
}

updateDashboard();