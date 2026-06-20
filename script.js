const hamburger = document.querySelector('.hamburger')
    const navLinks = document.querySelector('.nav-links')
    const menuBackdrop = document.querySelector('.menu-backdrop')

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        menuBackdrop.classList.toggle('active');
    })

    //close
    
     menuBackdrop.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        menuBackdrop.classList.remove('active');
    })
    ///close wen click on link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            menuBackdrop.classList.remove('active');
        })
    })


    // ...............slider,,,,,,,,,,,,, 
// let slideIndex = 0;

// function showSlides() {
//             let i;
//             let slides = document.getElementsByClassName("myslides");
//             let dots = document.getElementsByClassName("dot");
//             for (i = 0; i < slides.length; i++) {
//                 slides[i].style.display = "none";  
//             }
//             slideIndex++;
//             if (slideIndex > slides.length) {slideIndex = 1}    
//             for (i = 0; i < dots.length; i++) {
//                 dots[i].className = dots[i].className.replace(" active", "");
//             }
//             slides[slideIndex-1].style.display = "block";  
//             dots[slideIndex-1].className += " active";
//             setTimeout(showSlides, 5000 ); // Change image every 2 seconds
//         }

// showSlides();


// ...............faq.................... 
// faq accordion 

// document.addEventListener('DOMContentLoaded', function (){
//     const faqContainer = document.querySelector('.faq-content');

//     faqContainer.addEventListener('click', function (e) {
//         const groupHeader = e.target.closest('.faq-group-body')

//         if (!groupHeader) return;
        
//         const group = groupHeader.parentElement;
//         const groupBody = group.querySelector('.faq-group-body')
//         const icon = group.querySelector('i')

//         //toggle icon 
//         icon.classList.toggle('fa-plus')
//         icon.classList.toggle('fa-minus')

//         // Toggle Visibility of body 

//         groupBody.classList.toggle('open')

//         // close other faq boodies

//         const otherGroups = faqContainer.querySelectorAll('.faq-group')

//         otherGroups.forEach(function(otherGroup) {
//             if (otherGroup !== group) {
//                 const otherGroupsBody = otherGroup.querySelector('.faq-group-body')
//                 const otherIcon = otherGroup.querySelector('.faq-group-header i')

//                 otherGroupsBody.classList.remove('open')
//                 otherIcon.classList.remove('fa-minus')
//                 otherIcon.classList.add('fa-plus');
//             }
//         })

//     })
// })

document.addEventListener('DOMContentLoaded', function() {
        const faqContainer = document.querySelector('.faq-content');

        faqContainer.addEventListener('click', function (e){
            const groupHeader = e.target.closest('.faq-group-header');

            if(!groupHeader) return;

            const group = groupHeader.parentElement;
            const groupBody = group.querySelector('.faq-group-body');
            const icon = group.querySelector('i');

            //Toggle icon

            icon.classList.toggle('basil--plus-outline');
            icon.classList.toggle('iconoir--minus');


            // Toggle visibility of body

            groupBody.classList.toggle('open');

            // close other faq bodies
            const otherGroups = faqContainer.querySelectorAll('.faq-group');
            
            otherGroups.forEach( function(otherGroup){
                if (otherGroup !== group){
                    const otherGroupBody = otherGroup.querySelector('.faq-group-body');
                    const otherIcon = otherGroup.querySelector('.faq-group-header i');

                    otherGroupBody.classList.remove('open');
                    otherIcon.classList.remove('iconoir--minus');
                    otherIcon.classList.add('basil--plus-outline');
                }
            });
        });
    });
