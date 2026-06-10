const now = new Date();
document.querySelector('.year').innerHTML = now.getFullYear();

const eventArray = JSON.parse(localStorage.getItem('events')) || [];

const nameEnter = document.querySelector('.js-event-name');
const dateEnter = document.querySelector('.js-event-date');
const textAreaEnter = document.querySelector('.js-event-textarea');

nameEnter.addEventListener('keydown', (e) => { if (e.key === 'Enter') dateEnter.focus(); });
dateEnter.addEventListener('keydown', (e) => { if (e.key === 'Enter') textAreaEnter.focus(); });
textAreaEnter.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addEventFunction(); } });

document.querySelector('.add-event-button').addEventListener('click', () => addEventFunction());

function addEventFunction() {
    const eventName = document.querySelector('.js-event-name').value;
    const eventDate = document.querySelector('.js-event-date').value;
    const eventDescription = document.querySelector('.js-event-textarea').value;
    const errorMessage = document.querySelector('.error-message-generator');

    if (eventName.trim() === '' || eventDate.trim() === '' || eventDescription.trim() === '') {
        errorMessage.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fill all fields before adding an event';
        errorMessage.style.display = 'block';
        return;
    }
    errorMessage.style.display = 'none';

    eventArray.push({
        name: eventName.trim(),
        date: eventDate.trim(),
        description: eventDescription.trim()
    });
    localStorage.setItem('events', JSON.stringify(eventArray));

    document.querySelector('.js-event-name').value = '';
    document.querySelector('.js-event-date').value = '';
    document.querySelector('.js-event-textarea').value = '';

    showComingEvent();
}

showComingEvent();

function showComingEvent() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let pastHTML = '';
    let upcomingHTML = '';

    for (let i = 0; i < eventArray.length; i++) {
        const ev = eventArray[i];
        const evDate = new Date(ev.date);

        if (evDate < today) {
            pastHTML += `
                <div class="js-past-event-box js-box-for-event">
                    <h4>${ev.name}</h4>
                    <p class="js-date-pa"><i class="fa-regular fa-calendar"></i>${ev.date}</p>
                    <p class="js-description-pa">${ev.description}</p>
                    <button onclick="deleteByButtonFunction(${i})" class="js-delete-button"><i class="fa-solid fa-trash-can"></i> Delete</button>
                </div>`;
        } else {
            upcomingHTML += `
                <div class="js-upcoming-event-box js-box-for-event">
                    <h4>${ev.name}</h4>
                    <p class="js-date-pa"><i class="fa-regular fa-calendar"></i>${ev.date}</p>
                    <p class="js-description-pa">${ev.description}</p>
                    <button onclick="deleteByButtonFunction(${i})" class="js-delete-button"><i class="fa-solid fa-trash-can"></i> Delete</button>
                </div>`;
        }
    }

    document.querySelector('.paste-event-box').innerHTML = pastHTML || '<p class="empty-state">No past events yet.</p>';
    document.querySelector('.event-box-shower').innerHTML = upcomingHTML || '<p class="empty-state">No upcoming events yet.</p>';
}

function deleteByButtonFunction(index) {
    eventArray.splice(index, 1);
    localStorage.setItem('events', JSON.stringify(eventArray));
    showComingEvent();
}

document.querySelector('.search-input').addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    if (query === '') { showComingEvent(); return; }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let pastHTML = '';
    let upcomingHTML = '';

    eventArray.forEach((ev, i) => {
        if (!ev.name.toLowerCase().includes(query)) return;
        const evDate = new Date(ev.date);
        const card = `
            <div class="js-box-for-event ${evDate < today ? 'js-past-event-box' : 'js-upcoming-event-box'}">
                <h4>${ev.name}</h4>
                <p class="js-date-pa"><i class="fa-regular fa-calendar"></i>${ev.date}</p>
                <p class="js-description-pa">${ev.description}</p>
                <button onclick="deleteByButtonFunction(${i})" class="js-delete-button"><i class="fa-solid fa-trash-can"></i> Delete</button>
            </div>`;
        if (evDate < today) pastHTML += card;
        else upcomingHTML += card;
    });

    document.querySelector('.event-box-shower').innerHTML = upcomingHTML || '<p class="empty-state">No results found.</p>';
    document.querySelector('.paste-event-box').innerHTML = pastHTML || '<p class="empty-state">No results found.</p>';
});
