// task 1 :

let para = document.getElementById("para");

let btn1 = document.getElementById("btn1");
btn1.addEventListener("click", ()=>{
    para.setAttribute("class", "highlight");
});

// task 2 :

let btn2 = document.getElementById("btn2");

btn2.addEventListener("click", ()=>{
    para.removeAttribute("class", "highlight");
});


// task 3 :
let btn3 = document.getElementById("btn3");

btn3.addEventListener("click", ()=>{
    para.classList.toggle("highlight");
});



// task 4 :
let btn4 = document.getElementById("btn4");
btn4.addEventListener("click", ()=>{
    let checkAttribute = para.classList.contains("highlight");
    if (checkAttribute){
        alert("has class attribute");
    }else{
        alert("does'nt have class attribute");
    }
})



// task 5 :
let btn5 = document.getElementById("btn5");
btn5.addEventListener("click", ()=>{
    btn5.setAttribute("class", "active-btn");
})


// task 6 :
let body = document.body;

let btn6 = document.getElementById("btn6");
btn6.addEventListener("click", ()=>{
    body.classList.toggle("darkMode");
})
