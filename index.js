// uyga vazifa

// 1-vazifa
// const elbox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch((err) => console.log(err))


// function renderPosts(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.title}</h4>
//         <p>${element.body}</p>
//     </li>
//         `
//     elbox.insertAdjacentHTML("beforeend", html)
//     }
// }



// 2-vazifa
// const elbox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/comments")
// .then((res) => res.json())
// .then((data) => renderComments(data))
// .catch((err) => console.log(err))


// function renderComments(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25" >
//         <h3>${element.name}</h3>
//         <h5>${element.email}</h5>
//         <p>${element.body}</p>
//     </li>
//         `
//         elbox.insertAdjacentHTML("beforeend", html)
//     }
// }


// 3-vazifa
// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/albums")
// .then((res) => res.json())
// .then((data) => renderAlbums(data))
// .catch((err) => console.log(err))


// function renderAlbums(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25" >
//         <h2>${element.title}</h2>
//     </li>
//         `
//     elBox.insertAdjacentHTML("beforeend", html)
//     }
// }



// 4-vazifa
// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/photos")
// .then((res) => res.json())
// .then((data) => renderPhotos(data))
// .catch((err) => console.log(err))

// function renderPhotos(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25">
//         <h3>${element.title}</h3>
//         <img src="${element.url}" alt="">
//     </li>
//         `
//         elBox.insertAdjacentHTML("beforeend", html)
//     }
// }



// 5-vazifa
// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/todos")
// .then((res) => res.json())
// .then((data) => renderTodo(data))
// .catch((err) => console.log(err))

// function renderTodo(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25">
//         <h3>${element.title}</h3>
//     <p class="${element.completed ? 'text-success' : 'text-danger'}">
//         ${element.completed}
//     </p>
//     </li>
//         `
//         elBox.insertAdjacentHTML("beforeend", html)
//     }
// }


// 6-vazifa
// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/users")
// .then((res) => res.json())
// .then((data) => renderUsers(data))
// .catch((err) => console.log(err))

// function renderUsers(data){
//     for (const element of data) {
//         let html = `
//     <li class = "bg-secondary-subtle p-3 rounded w-25">
//         <h2>${element.name}</h2>
//         <h3>${element.username}</h3>
//         <p>${element.email}</p>
//         <p>${element.address.street}</p>
//         <p>${element.address.suite}</p>
//         <p>${element.address.city}</p>
//         <p>${element.address.zipcode}</p>
//         <p>${element.phone}</p>
//         <p>${element.website}</p>
//         <p>${element.company.name}</p>
//         <p>${element.company.catchPhrase}</p>
//         <p>${element.company.bs}</p>
//     </li>
//         `
//     elBox.insertAdjacentHTML("beforeend", html)
//     }
// }




// Qo'shimcha

// 2-masala
// function checkNumber(num){
//     return new Promise((resolve, reject) => {
//         if (num > 0) {
//             resolve("Positive number")
//         }else{
//             reject("Not positive")
//         }
//     })
// }
// checkNumber(1)
//   .then(msg => console.log(msg))
//   .catch(err => console.log(err));


// 3-masala
// function waitAndPrint(){
//     return new Promise((resolve) => setTimeout(() => {
//         resolve("done");
//     }, 2000))
// }


// waitAndPrint()
// .then(msg => console.log(msg))


// 4-masala
// function threeStep(text){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(text)
//         }, 1000);
//     })
// }

// threeStep("step 1")
// .then(result => {
//     console.log(result);
//     return threeStep ("step 2")
// })
// .then(result => {
//     console.log(result);
//     return threeStep("Step 3");
// })
// .then(result => {
//     console.log(result);
// });


// 5-masala
// function sayHello(){
//     return new Promise((resolve) => {
//         resolve("Hello!")
//     })
// }

// sayHello().then(msg => console.log(msg))


// 6-masala
// function waitOneSecond(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("1 soniya o'tdi")
//         }, 1000);
//     })
// }

// waitOneSecond().then(msg => {
//     console.log(msg);
// })


// 7-masala
// function sayBye(){
//     return new Promise((resolve, reject) => {
//         reject("Bye!")
//     })
// }
//     sayBye().catch(err => {
//         console.log(err);
        
//     })


// 8-masala
// function login(username, password){
//     return new Promise((resolve, reject) => {
//         if (username === "admin" && password === 1234) {
//             resolve("Login succusful!")
//         }else{
//             reject("Login failed")
//         }
//     })
// }

// login("admin", 123).then(result => console.log(result)).catch(err => console.log(err))


// 9-masala
// function wait(ms){
//     return new Promise((resolve, reject) => {
//         if (ms <= 2000) {
//             setTimeout(() => {
//                 resolve("vaqt yetdi")
//             }, 1000);
//         }else{
//             setTimeout(() => {
//                 reject("Vaqt yetmadi")
//             }, 1000);
//         }
//     })
// }
//     wait(1000).then(result => console.log(result)).catch(err => console.log(err))


