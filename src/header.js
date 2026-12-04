document.querySelector('header').innerHTML = `
    <nav id="nav-links">
        <a href="index.html">Dashboard</a>
        <a href="modules.html">Modules</a>
        <a href="references.html">References</a>
    </nav>
    <small id="date-time">Session Clock: ${(new Date()).toLocaleString('en-US', { timeZone: 'America/Chicago' })}</small>
`;

const updateTime = () => {
    document.getElementById('date-time').innerHTML = `Session Clock: ${(new Date()).toLocaleString('en-US', { timeZone: 'America/Chicago' })}`;
};
setInterval(updateTime, 1000); // Measures in milliseconds (1 sec = 1000 ms)