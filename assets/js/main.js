// Theme change
const themeColours = ['#d7dff5', '#c4d0f2', '#b6c5f0', '#a6bbf5', '#8fabf7', '#dee6fa'];
let colorIndex = 0;

document.getElementById('themeBtn')
    .addEventListener('click', function(){
        document.body.style.backgroundColor = themeColours[colorIndex];
        colorIndex = (colorIndex + 1) % themeColours.length;
    });


// Show Current Day and Date
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const currentDate = new Date();
const month = months[currentDate.getMonth()];
const day = days[currentDate.getDay()];

document.getElementById('currentDay').innerText = day;
document.getElementById('currentDate').innerText = month + ' ' + currentDate.getDate() + ' ' + currentDate.getFullYear();


// Task completing process
taskCompletion('first-complete-btn', 'assigned-tasks', 'completed-task', 'first-task-heading', 'histories');
taskCompletion('second-complete-btn', 'assigned-tasks', 'completed-task', 'second-task-heading', 'histories');
taskCompletion('third-complete-btn', 'assigned-tasks', 'completed-task', 'third-task-heading', 'histories');
taskCompletion('fourth-complete-btn', 'assigned-tasks', 'completed-task', 'fourth-task-heading', 'histories');
taskCompletion('fifth-complete-btn', 'assigned-tasks', 'completed-task', 'fifth-task-heading', 'histories');
taskCompletion('sixth-complete-btn', 'assigned-tasks', 'completed-task', 'sixth-task-heading', 'histories');


// Clear History Section
document.getElementById('clearHistoryBtn')
    .addEventListener('click', function() {
        document.getElementById('histories').innerHTML = '';
    });