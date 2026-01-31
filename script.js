import { API_KEY } from "./config";


function openFeatures() {
    var allElems = document.querySelectorAll('.elem')
    var fullElemPage = document.querySelectorAll('.fullElem')
    var fullElemPageBackBtn = document.querySelectorAll('.fullElem .back')

    allElems.forEach(function(elem) {
        elem.addEventListener('click', function() {
            fullElemPage[elem.id].style.display = 'block'
        })
    })

    fullElemPageBackBtn.forEach(function(back) {
        back.addEventListener('click', function() {
            fullElemPage[back.id].style.display = 'none'
        })
    })
}
openFeatures()


// function dailyGoals() {
//     var currentGoal = []
//     if(localStorage.getItem('currentGoal')) {
//         currentGoal = JSON.parse(localStorage.getItem('currentTask'))
//     }else {
//         console.log('Goal List is Empty')
//     }

//     function renderGoal() {
//         localStorage.setItem('currentGoal', JSON.stringify(currentGoal))
//         let allGoals = document.querySelectorAll('.allGoals')

//         let sum = ''
//         currentGoal.forEach(function(elen,idx) {
//             sum += `<div class="goal">
//                                 <h5>${elem.task} <span class=${elem.imp}></span></h5> 
//                                 <button id=${idx}>Done</button>
//                             </div>`
//         })
//         allGoals.innerHTML = sum

//         var donBtn = document.querySelectorAll('.goal button')

//         donBtn.forEach(function(butn) {
//             butn.addEventListener('click', function() {
//                 currentGoal.splice(butn.id, 1)
//                 renderGoal()
//             })
//         })
//     }
//     renderGoal()
//     let forms =document.querySelectorAll('.addGoal form')
//     let goalInput = document.querySelectorAll('.addGoal form #task-input')

//     forms.addEventListener('submit', function(e) {
//         e.preventDefault()
//         currentGoal.push(
//             {
//                 goal:goalInput.value
//             }
//         )
//         renderGoal()

//         goalInput.value = ''
//     })
// }
function dailyGoals() {
    var currentGoal = []

    if (localStorage.getItem('currentGoal')) {
        currentGoal = JSON.parse(localStorage.getItem('currentGoal'))
    }

    function renderGoal() {
        localStorage.setItem('currentGoal', JSON.stringify(currentGoal))

        let allGoals = document.querySelector('.allGoals')
        let sum = ''

        currentGoal.forEach(function (elem, idx) {
            sum += `
              <div class="goal">
                <h5>${elem.goal}</h5>
                <button data-id="${idx}">Done</button>
              </div>`
        })

        allGoals.innerHTML = sum
    }

    renderGoal()

    document.querySelector('.allGoals').addEventListener('click', function (e) {
        if (e.target.tagName === 'BUTTON') {
            currentGoal.splice(e.target.dataset.id, 1)
            renderGoal()
        }
    })

    let form = document.querySelector('.addGoal form')
    let goalInput = document.querySelector('.addGoal form #task-input')

    form.addEventListener('submit', function (e) {
        e.preventDefault()
        if (!goalInput.value.trim()) return

        currentGoal.push({ goal: goalInput.value })
        goalInput.value = ''
        renderGoal()
    })
}



dailyGoals()

function todoList() {
    var currentTask = []
    if(localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }else {
        console.log('Task List is Empty')
    }


    function renderTask() {
        localStorage.setItem('currentTask', JSON.stringify(currentTask))
        let allTask = document.querySelector('.allTask')

        let sum = ''
        currentTask.forEach(function(elem,idx) {
            sum = sum + `<div class="task">
                            <h5>${elem.task} <span class=${elem.imp}></span></h5> 
                            <button id=${idx}>Mark as completed</button>
                        </div>`

        })
        allTask.innerHTML = sum

        var markCompletedBtn = document.querySelectorAll('.task button')

        markCompletedBtn.forEach(function (btn) {
            btn.addEventListener('click', function() {
                currentTask.splice(btn.id, 1)
                renderTask()
                
            })
        })
    }
    renderTask()

    let form = document.querySelector('.addTask form')
    let taskInput = document.querySelector('.addTask form #task-input')
    let taskDetailsInput = document.querySelector('.addTask form textarea')
    let taskCheckbox = document.querySelector('.addTask form #check')

    form.addEventListener('submit', function(e) {
        e.preventDefault()
        currentTask.push(
            {
                task:taskInput.value, 
                details:taskDetailsInput.value, 
                imp:taskCheckbox.checked
            }
        )
        
        
        renderTask()
        
        taskCheckbox.checked = false
        taskInput.value = ''
        taskDetailsInput = ''
    })

    
} 
todoList()

function dailyPlanner() {
    var dayPlanner = document.querySelector('.day-planner')

    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData') || '{}')

    var hours = Array.from({length:18},(_,idx)=>`${6+idx}:00 - ${7+idx}:00`)


    var wholeDaySum = ''

    hours.forEach(function(elem,idx) {

        var savedData = dayPlanData[idx] || ''

        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
                        <p>${elem}</p>
                        <input id=${idx} type="text" placeholder="..." value="${savedData}">
                    </div>`
    })

    dayPlanner.innerHTML = wholeDaySum


    var dayPlannerInput = document.querySelectorAll('.day-planner input')

    dayPlannerInput.forEach(function(elem) {
        elem.addEventListener('input', function() {
            dayPlanData[elem.id] = elem.value

            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
        })
    })
}
dailyPlanner()

function motivationalQuote() {
    var motivationQuoteContent = document.querySelector('.motivation-2 h3')
    var motivationAuthor = document.querySelector('.motivation-3 h2')

    async function fetchQuote() {
        let response = await fetch('https://dummyjson.com/quotes/random')
        let data = await response.json()

        motivationQuoteContent.innerHTML = data.quote
        motivationAuthor.innerHTML = data.author
    }
    fetchQuote()
}
motivationalQuote()


function pomodoroTimer() {
    let timer = document.querySelector('.pomo-timer h1')
    var startBtn = document.querySelector('.pomo-timer .start-timer')
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
    var resetBtn = document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector('.pomodoro-fullpage .session')
    var isWorkSession = true

    let timerInterval = null
    let totalSeconds = 25*60

    function upDateTimer() {
        let minutes = Math.floor(totalSeconds/60)
        let seconds = totalSeconds%60

        timer.innerHTML = `${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')}`
    }
    upDateTimer()

    function startTimer() {
        clearInterval(timerInterval)

        if(isWorkSession) {
            
            
            timerInterval = setInterval(function() {

                if(totalSeconds > 0) {
                    totalSeconds--
                    upDateTimer()
                } else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = 'var(--blue)'
                    totalSeconds = 5*60
                }
            },2)
        } else {
            
            
            timerInterval = setInterval(function() {

                if(totalSeconds > 0) {
                    totalSeconds--
                    upDateTimer()
                } else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--green)'
                    totalSeconds = 25*60
                }
            },2)
        }
    }
    startBtn.addEventListener('click', startTimer)

    function pauseTimer() {
        clearInterval(timerInterval)
    }
    pauseBtn.addEventListener('click', pauseTimer)

    function resetTimer() {
        totalSeconds = 25*60
        clearInterval(timerInterval)
        upDateTimer()
    }
    resetBtn.addEventListener('click', resetTimer)
}
pomodoroTimer()

function weatherFunctionality() {
    var apiKey = API_KEY
    var city = 'DehraDun'

    var header1Time = document.querySelector('.header1 h1')
    var header1Date = document.querySelector('.header1 h2')
    var header2Temp = document.querySelector('.header2 h2')
    var header2Condition = document.querySelector('.header2 h4')
    var precipitation = document.querySelector('.header2 .precipitation')
    var humidity = document.querySelector('.header2 .humidity')
    var wind = document.querySelector('.header2 .wind')


    async function weatherAPICall() {
        var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
        var data = await response.json()
        console.log(data)

        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `${data.current.condition.text}`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        precipitation.innerHTML = `Heat Index: ${data.current.heatindex_c}%`
    }
    weatherAPICall()

    function timeDate() {
        const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        const monthsName = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
        ];
        
        var date = new Date()
        var dayOfWeek = totalDaysOfWeek[date.getDay()]
        var hours = date.getHours()
        var minutes = date.getMinutes()
        var seconds = date.getSeconds()
        var date1 = date.getDate()
        var month = monthsName[date.getMonth()]
        var year = date.getFullYear()

        header1Date.innerHTML = `${date1} ${month}, ${year}`

        if(hours>12) {
            header1Time.innerHTML = `${dayOfWeek} , ${String(hours-12).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`
        } else {
            header1Time.innerHTML = `${dayOfWeek} , ${String(hours).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} AM`
        }
    }

    setInterval(() => {
        timeDate()
    },1000)

}
weatherFunctionality()


function changeTheme() {

    var theme = document.querySelector('.theme')
    var rootElement = document.documentElement

    var flag = 0
    theme.addEventListener('click', function () {

        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#222831')
            rootElement.style.setProperty('--tri1', '#948979')
            rootElement.style.setProperty('--tri2', '#393E46')
            flag = 1
        } else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#F1EFEC')
            rootElement.style.setProperty('--sec', '#030303')
            rootElement.style.setProperty('--tri1', '#D4C9BE')
            rootElement.style.setProperty('--tri2', '#123458')
            flag = 2
        } else if (flag == 2) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#381c0a')
            rootElement.style.setProperty('--tri1', '#FEBA17')
            rootElement.style.setProperty('--tri2', '#74512D')
            flag = 0
        }

    })


}

changeTheme()