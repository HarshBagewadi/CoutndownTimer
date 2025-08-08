const endDate = new Date('08 August 2025 15:49:00').getTime();
const startDate = new Date().getTime();

function updateTimer(){
    const currentDate = new Date().getTime();
    const distanceCovered = currentDate - startDate; 
    const distancePending = endDate - currentDate;

    const days= Math.floor(distancePending / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distancePending % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distancePending % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distancePending % (1000 * 60)) /(1000));

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours; 
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    const totalDistance = endDate - startDate;
    const percentage = (distanceCovered / totalDistance) * 100;
    
    document.getElementById("progressBar").style.width = percentage + "%";
    
    if (distancePending < 0) {
        clearInterval(timerInterval);
        document.getElementById("countdown").innerHTML = "Countdown Finished!";
        document.getElementById("progressBar").style.width = "100%";
    }
}

const timerInterval = setInterval(updateTimer, 1000);
updateTimer();
