


// const scrollSpy = new bootstrap.ScrollSpy(document.body, {
//     target: '#navbar',
//     offset: 90
// });

// scrollSpy.refresh();


console.log("gyuh");


let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("#navbar .nav-link");



window.addEventListener("scroll", () => {
    let scrollPosition = window.scrollY + 150;
    let currentSection = "";

    sections.forEach((section) => {
        console.log(section.offsetTop)
        const sectionTop = section.offsetTop ; 
        const sectionHeight = section.offsetHeight;

        if ( scrollPosition>= sectionTop &&
            scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

   
navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }});

});


 



// let tabs = document.querySelectorAll('#technology .nav-link');
// let tabContent = document.querySelectorAll('#technology .tab-content .tab-pane');
  

// tabs.forEach(tab => {
//     tab.addEventListener('shown.bs.tab', function () {
//         tabContent.forEach((tabPane) => {
//             tabPane.classList.add("show");
//         })
//         tabPane.classList.remove("show");
//     });
// })

