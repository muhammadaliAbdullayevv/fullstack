let lesson = {subject:"JavaScript", room: 5, time: "14:00" }
lesson.time = "16:00";
delete lesson.room;
console.log(lesson);