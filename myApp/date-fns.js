const { addDays, addYears, addMonths } = require("date-fns")

const todayDate = new Date()

const year = todayDate.getFullYear()
const month = todayDate.getMonth()
const date = todayDate.getDate()
const day = todayDate.getDay()
const hours = todayDate.getHours()
const minutes = todayDate.getMinutes()
const seconds = todayDate.getSeconds()
const milliSeconds = todayDate.getMilliseconds()

const addingDays = addDays(todayDate, 234)

const addingYears = addYears(todayDate, 3)

const addingMonths = addMonths(todayDate, 4)
