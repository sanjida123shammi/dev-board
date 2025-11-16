// Shared functions
function getTextValue(id) {
    const getInnerText = document.getElementById(id).innerText;
    const textValue = parseFloat(getInnerText);
    return textValue;
}

// Task completion function
function taskCompletion(completeBtn, assigned, completed, taskHeading, histories) {
    document.getElementById(completeBtn)
    .addEventListener('click', function(event){
        event.preventDefault();

        // Getting the assigned tasks and total completed tasks' number
        const assignedTaskNumber = getTextValue(assigned);        
        const completedTask = getTextValue(completed);

        // Task left
        const taskLeft = assignedTaskNumber - 1 ;

        // Total completed task
        const newTaskCompleted = completedTask + 1 ;

        // Showing the updated task number
        document.getElementById(assigned).innerText = taskLeft;
        document.getElementById(completed).innerText = newTaskCompleted;

        // Disable the button
        document.getElementById(completeBtn).setAttribute('disabled', 'true');

        // Send the info to the History Section
        const taskHeadingText = document.getElementById(taskHeading).innerText;
        const now = new Date();
        const showTime = now.toLocaleTimeString()
        
        const div = document.createElement('div');
        div.classList.add('history');

        div.innerHTML = `You have Completed The Task ${taskHeadingText} at ${showTime}`;

        document.getElementById(histories).appendChild(div);
    })
}