const grades = [85, 22, 24, 90, 75, 96, 60, 55, 45];

function addGrade(grade) {
  grades.push(grade);
}

function removeFailingGrades() {
  for (let i = grades.length - 1; i >= 0; i--) {
    const grade = grades[i];
    if (grade < 70) {
      const index = grades.indexOf(grade);
      grades.splice(index, 1);
    }
  }
}

function printGrades() {
  for (let grade of grades) {
    console.log(grade);
  }
}

removeFailingGrades();
printGrades();

const guests = ["Anna", "", "George", "", "Saba", "Nick", ""];

function cleanList(list) {
  const newList = [];
  for (let item of list) {
    if (item) {
      newList.push(item);
    }
  }
  console.log(newList);
}

cleanList(guests);
