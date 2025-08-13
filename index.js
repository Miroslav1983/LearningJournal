/*const articles = document.querySelectorAll('.articles a')
const viewMoreBtn = document.getElementById('view-more-btn')

function setupBlogs() {

    let limit = window.matchMedia("(max-width: 768px)").matches ? 3 : 6
    articles.forEach((article, index) => {
        article.style.display = index < limit ? "block" : "none"
    })

    viewMoreBtn.style.display = articles.length > limit ? "block" : "none"

}

viewMoreBtn.addEventListener('click', () => {
        articles.forEach(article => article.style.display = "block")
        viewMoreBtn.style.display = "none"
    })

setupBlogs()
window.addEventListener('resize', setupBlogs)



const articles = document.querySelectorAll('.articles a')
const viewMoreBtn = document.getElementById('view-more-btn')
const viewLessBtn = document.getElementById('view-less-btn')

let limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6
let isExpanded = false

function setupArticles(){

    limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6

    if (!isExpanded){
        articles.forEach((article, index) => {
            article.style.display = index < limit ? "block" : "none"
        })
    }

    viewMoreBtn.style.display = !isExpanded && articles.length > limit ? "block" : "none"
    viewLessBtn.style.display = isExpanded ? "block" : "none"
}

viewMoreBtn.addEventListener('click', () => {
    isExpanded = true
    articles.forEach(article => article.style.display = "block")
    viewMoreBtn.style.display = "none"
    viewLessBtn.style.display = "block"
})

viewLessBtn.addEventListener('click', () => {
    isExpanded = false
    articles.forEach((article, index) => {
        article.style.display = index >= limit ? "none" : "block"
    })
    viewMoreBtn.style.display = "block"
    viewLessBtn.style.display = "none"
})

setupArticles()
window.addEventListener('resize', setupArticles)




const articles = document.querySelectorAll('.articles a');
const viewMoreBtn = document.getElementById('view-more-btn');
const viewLessBtn = document.getElementById('view-less-btn');

let limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6;
let isExpanded = false; // track whether all articles are shown

function setupArticles() {
    limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6;

    if (!isExpanded) {
        articles.forEach((article, index) => {
            article.style.display = index < limit ? "block" : "none";
        });
    }

    viewMoreBtn.style.display = !isExpanded && articles.length > limit ? "block" : "none";
    viewLessBtn.style.display = isExpanded ? "block" : "none";
}

viewMoreBtn.addEventListener('click', () => {
    isExpanded = true;
    articles.forEach(article => article.style.display = "block");
    viewMoreBtn.style.display = "none";
    viewLessBtn.style.display = "block";
});

viewLessBtn.addEventListener('click', () => {
    isExpanded = false;
    articles.forEach((article, index) => {
        article.style.display = index < limit ? "block" : "none";
    });
    viewMoreBtn.style.display = "block";
    viewLessBtn.style.display = "none";
});

setupArticles();
window.addEventListener('resize', setupArticles);
*/


const articles = document.querySelectorAll('.articles a')
const viewLessBtn = document.getElementById('view-less-btn')
const viewMoreBtn = document.getElementById('view-more-btn')
const navHamburger = document.getElementById('nav-hamburger')
const myLinks = document.querySelector('.my-links')

/*const articles = document.querySelectorAll('.articles a');
const viewMoreBtn = document.getElementById('view-more-btn');
const viewLessBtn = document.getElementById('view-less-btn');*/

navHamburger.addEventListener('click', function(){
    myLinks.classList.toggle('open')
})

let limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6
let isExpanded = false

/*let limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6;
let isExpanded = false; // track whether all articles are shown*/

function setupArticles(){

    limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6

    if (!isExpanded){
        articles.forEach((article, index) => {
            article.style.display = index < limit ? "block" : "none"
        })
    }

    viewMoreBtn.style.display = !isExpanded && articles.length > limit ? "block" : "none"
    viewLessBtn.style.display = isExpanded ? "block" : "none"
}

/*function setupArticles() {
    limit = window.matchMedia('(max-width: 768px)').matches ? 3 : 6;

    if (!isExpanded) {
        articles.forEach((article, index) => {
            article.style.display = index < limit ? "block" : "none";
        });
    }

    viewMoreBtn.style.display = !isExpanded && articles.length > limit ? "block" : "none";
    viewLessBtn.style.display = isExpanded ? "block" : "none";
} */

viewLessBtn.addEventListener('click', function(){
    isExpanded = false
    articles.forEach((article, index) => {
        article.style.display = index < limit ? "block" : "none"

    })
    viewLessBtn.style.display = "none"
    viewMoreBtn.style.display = "block"
})

viewMoreBtn.addEventListener('click', function(){
    isExpanded = true
    articles.forEach(article => article.style.display = 'block')
    viewMoreBtn.style.display = "none"
    viewLessBtn.style.display = "block"
})

setupArticles()
window.addEventListener('resize', setupArticles)



























































