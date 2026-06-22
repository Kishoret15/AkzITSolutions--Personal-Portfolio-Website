const projects = [
    {
        title: 'VizFlow · Analytics Dashboard',
        desc: 'Real-time data visualization with interactive charts and live updates.',
        tag: 'React + D3'
    },
    {
        title: 'EcoTrack Mobile App',
        desc: 'Cross-platform app for tracking carbon footprint with gamification.',
        tag: 'React Native + Firebase'
    },
    {
        title: 'TaskSphere · Team Tool',
        desc: 'Collaborative task manager with drag-and-drop and Slack integration.',
        tag: 'Node.js + Vue'
    },
    {
        title: 'Portfolio Builder',
        desc: 'Modern responsive portfolio template with theme customization.',
        tag: 'HTML + CSS + JS'
    }
];

const container = document.getElementById('projectContainer');
container.innerHTML = projects.map(p => `
    <div class="project-card">
        <h3>${p.title}</h3>
        <span class="tag">${p.tag}</span>
        <p>${p.desc}</p>
        <a href="#"><i class="fab fa-github"></i> Code</a>
        <a href="#"><i class="fas fa-external-link-alt"></i> Demo</a>
    </div>
`).join('');

document.querySelector('.btn-primary')?.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! Connect with me through the contact info above.');
});