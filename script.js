const timedisp = document.querySelector('.time');
const datedisp = document.querySelector('.date');
const allbuttons = document.querySelector('.buttons');
const displaystopwatch = document.querySelector('#stopwatchdisp');
const startbtn = document.querySelector('.btn-green');
const stopbtn = document.querySelector('.btn-red');
const resetbtn = document.querySelector('.btn-blue');
const hourinp = document.querySelector('#hourinput');
const mininp = document.querySelector('#mininput');
const secinp = document.querySelector('#secinput');
const timerinput = document.querySelector('.timerinputs');
const displaytimer = document.querySelector('#timerdisp');
const alltabs = document.querySelectorAll('.tab');
const timerspeech = new SpeechSynthesisUtterance("Timer finished");
const hrsalarm = document.querySelector('#alarmhour');
const minalarm = document.querySelector('#alarmmin');
const amorpm = document.querySelector('.alarmperiod');
const displayalarm = document.querySelector('#alarmdisp');
const alarmspeech = new SpeechSynthesisUtterance("Alarm!");
const setbutton=document.querySelector(".alarmbtn.setbtn");
const clearbutton=document.querySelector(".alarmbtn.clearbtn");
let isrunning = false;
let starttime = 0;
let timepassed = 0;
let stopwatchinterval = null;
let istimerrunning = 0;
let timerinterval = null;
let totalseconds = 0;
let ogseconds = 0;
let isalarmset = false;
let alarmtime = null;

function getactivetab() {
    const activetab = document.querySelector('.tab.active');
    const tabid = activetab.id;
    return tabid;
}

function handlerstart() {
    if (getactivetab() == 'stopwatch') {
        startstopwatch();
    } else if (getactivetab() == 'timer') {
        starttimer();
    } if (getactivetab() == 'clock') {
        allbuttons.classList.add('hidden');
    }
}
startbtn.addEventListener("click", handlerstart);
function handlerstop() {
    if (getactivetab() == 'stopwatch') {
        stopstopwatch();
    } else if (getactivetab() == 'timer') {
        stoptimer();
    }
}
stopbtn.addEventListener("click", handlerstop);
function handlerreset() {
    if (getactivetab() == 'stopwatch') {
        resetstopwatch();
    } else if (getactivetab() == 'timer') {
        resettimer();
    }
}
resetbtn.addEventListener("click", handlerreset);

if (getactivetab() == 'clock') {
    allbuttons.classList.add('hidden');
}

function clockupdate() {
    const now = new Date();
    var hrs = now.getHours();
    var min = now.getMinutes();
    var sec = now.getSeconds();
    hrs = hrs < 10 ? '0' + hrs : hrs;
    min = min < 10 ? '0' + min : min;
    sec = sec < 10 ? '0' + sec : sec;
    var timestr = hrs + ':' + min + ':' + sec;
    timedisp.textContent = timestr;
    if (isalarmset == true) {
        const currtime = hrs + ':' + min;
        if (currtime == alarmtime) {
            alarmtriggered();
        }
    }
}
clockupdate();
setInterval(clockupdate, 1000);

alltabs.forEach(tab => {
    tab.addEventListener("click", switchtab);
});
function switchtab(event) {
    alltabs.forEach(tab => {
        tab.classList.remove("active")
    });
    event.target.classList.add("active");
    let tabid = event.target.id;
    const allcontent = document.querySelectorAll('.dispcontent');
    allcontent.forEach(dispcontent => {
        dispcontent.classList.remove("active");
    })
    const contentid = tabid + 'content';
    const targetcontent = document.getElementById(contentid);
    targetcontent.classList.add("active");
    if (tabid == 'clock' || tabid == 'alarm') {
        allbuttons.classList.add("hidden");
    } else {
        allbuttons.classList.remove("hidden");
    }
}

const toggleswitch = document.querySelector('.toggle-switch');
toggleswitch.addEventListener("click", togglemode);
function togglemode() {
    const body = document.body;
    body.classList.toggle('dark-mode')
}

function dateupdate() {
    const now = new Date();
    var dayofweek = now.getDay();
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let datestr = "";
    var month = now.getMonth();
    var months = ['Jan', 'Feb', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var date = now.getDate();
    date = date < 10 ? '0' + date : date;
    var year = now.getFullYear();
    datestr = days[dayofweek] + ', ' + months[month] + ' ' + date + ', ' + year;
    datedisp.textContent = datestr;
}
dateupdate()

function updatestopwatch() {
    const curr = Date.now();
    const totaltimepassed = curr - starttime + timepassed;
    const totalcentisec = Math.floor(totaltimepassed / 10);
    let centisec = Math.floor(totalcentisec % 100);
    const totalsec = Math.floor(totaltimepassed / 1000);
    let min = Math.floor(totalsec / 60);
    let sec = Math.floor(totalsec % 60);
    centisec = centisec < 10 ? '0' + centisec : centisec;
    min = min < 10 ? '0' + min : min;
    sec = sec < 10 ? '0' + sec : sec;
    var timestr = min + ':' + sec + ':' + centisec;
    displaystopwatch.textContent = timestr;
}

function startstopwatch() {
    if (isrunning == true) {
        return;
    }
    starttime = Date.now();
    isrunning = true;
    stopwatchinterval = setInterval(updatestopwatch, 10);
}

function stopstopwatch() {
    if (isrunning == false) {
        return;
    }
    clearInterval(stopwatchinterval);
    timepassed += Date.now() - starttime;
    isrunning = false;
}

function resetstopwatch() {
    if (isrunning == true) {
        clearInterval(stopwatchinterval);
    }
    isrunning = false;
    starttime = 0;
    timepassed = 0;
    stopwatchinterval = null;
    displaystopwatch.textContent = "00:00:00";
}

function starttimer() {
    if (istimerrunning == true) {
        return;
    }
    if (totalseconds == 0) {
        var hrs = parseInt(hourinp.value);
        var min = parseInt(mininp.value);
        var sec = parseInt(secinp.value);
        totalseconds = hrs * 3600 + min * 60 + sec;
    }
    timerinput.style.display = 'none';
    displaytimer.style.display = 'block';
    istimerrunning = true;
    ogseconds = totalseconds;
    timerinterval = setInterval(updatetimer, 1000);
}

function updatetimer() {
    totalseconds--;
    if (totalseconds <= 0) {
        clearInterval(timerinterval);
        displaytimer.textContent = "00:00:00";
        istimerrunning = false;
        speechSynthesis.speak(timerspeech);
    }
    let hrs = Math.floor(totalseconds / 3600);
    let min = Math.floor((totalseconds % 3600) / 60);
    let sec = Math.floor(totalseconds % 60);
    hrs = hrs < 10 ? '0' + hrs : hrs;
    min = min < 10 ? '0' + min : min;
    sec = sec < 10 ? '0' + sec : sec;
    var timestr = hrs + ':' + min + ':' + sec;
    displaytimer.textContent = timestr;
}

function stoptimer() {
    if (istimerrunning == false) {
        return;
    }
    clearInterval(timerinterval);
    istimerrunning = false;
}

function resettimer() {
    if (istimerrunning == true) {
        clearInterval(timerinterval);
    }
    istimerrunning = 0;
    timerinterval = null;
    totalseconds = 0;
    ogseconds = 0;
    timerinput.style.display = 'flex';
    displaytimer.style.display = 'none';
}

setbutton.addEventListener("click",setalarm);
clearbutton.addEventListener("click",clearalarm);
function setalarm() {
    let hrs = parseInt(hrsalarm.value);
    let min = parseInt(minalarm.value);
    let period = amorpm.value;
    if (period == "PM" && hrs != 12) {
        hrs += 12;
    } else if (period == "AM" && hrs == 12) {
        hrs = 0;
    }
    hrs = hrs < 10 ? '0' + hrs : hrs;
    min = min < 10 ? '0' + min : min;
    alarmtime = hrs + ":" + min;
    isalarmset = true;
    displayalarm.textContent = "Alarm set for " + hrsalarm.value + ":" + minalarm.value + " " + period;
}

function alarmtriggered() {
    speechSynthesis.speak(alarmspeech);
    alert("⏰ Alarm! Time's up!");
    clearalarm();
}

function clearalarm() {
    isalarmset = false;
    alarmtime = null;
    displayalarm.textContent="No alarm set";
}