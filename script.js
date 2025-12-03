const year=document.getElementById("year");
const date1=document.getElementById("date");
const month1=document.getElementById("month-name")
const week=document.getElementById("month-day");

const date=new Date()
const month=date.getMonth()

month1.innerText=date.toLocaleString("en",{month:"long"})
week.innerText=date.toLocaleString("en",{weekday:"long"})
year.innerText=date.getFullYear()
date1.innerText=date.getDate()