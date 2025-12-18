//STEP 1
// Create an application that gets the number of days in a month. Display that result within the console window.
// function getDaysInMonth(year, month) {
//     // Month is 0-indexed (0 = January, 1 = February, etc.)
//     const days = new Date(year, month + 1, 0).getDate();
//     console.log(`Number of days in month ${month + 1}: ${days}`);
//     return days;
// }

// getDaysInMonth(2025, 1);

//STEP 2
//Create an application that gets the month name from a particular date. Display that result within the console window.
// function getMonthName(dateString) {
//     const date = new Date(dateString);
//     const monthNames = ["January", "February", "March", "April", "May", "June",
//                         "July", "August", "September", "October", "November", "December"];
//     const monthName = monthNames[date.getMonth()];
//     console.log(`Month name: ${monthName}`);
//     return monthName;
// }

// getMonthName("2025-03-15"); 

//STEP 3
// Create an application that tests whether a date is a weekend. Display that result within the console window.
// function isWeekend(dateString) {
//     const date = new Date(dateString);
//     const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
//     const isWeekendResult = (dayOfWeek === 0 || dayOfWeek === 6);
//     console.log(`Date ${dateString} is weekend: ${isWeekendResult}`);
//     return isWeekendResult;
// }

// isWeekend("2025-12-20"); 

//STEP 4
// Create an application that gets yesterday's day of the week. For instance, if today is Tuesday, the console window should display Monday.
// function getYesterdayDay() {
//     const today = new Date();
//     const yesterday = new Date(today);
//     yesterday.setDate(today.getDate() - 1);

//     const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//     const yesterdayDayName = dayNames[yesterday.getDay()];

//     console.log(`Yesterday's day of the week: ${yesterdayDayName}`);
//     return yesterdayDayName;
// }

// getYesterdayDay();

//STEP 5
// Create an application that gets the current day of the week. The twist here is that I want only the first letter of the day. If today is Tuesday, the letter T should be displayed in the console window.
// function getCurrentDayFirstLetter() {
//     const today = new Date();
//     const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//     const currentDayName = dayNames[today.getDay()];
//     const firstLetter = currentDayName.charAt(0);

//     console.log(`First letter of today's day: ${firstLetter}`);
//     return firstLetter;
// }

// getCurrentDayFirstLetter();
