// fetch('data.json')
//   .then(response => response.json())
//   .then(data => {
//     const container = document.getElementById('student-container');
//     data.forEach(student => {
//       const card = document.createElement('div');
//       card.className = 'card';
//       card.innerHTML = `
//         <h3>${student.name}</h3>
//         <p><strong>Course:</strong> ${student.course}</p>
//         <p><strong>Email:</strong> ${student.email}</p>
//       `;
//       container.appendChild(card);
//     });
//   });


fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('student-container');
    data.forEach(function(student) {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = 
        student.name + "<br>" +
        student.course + "<br>" +
        student.email
      container.appendChild(card);
    });
  });
