const articles = document.querySelectorAll('.articles a')
const viewLessBtn = document.getElementById('view-less-btn')
const viewMoreBtn = document.getElementById('view-more-btn')
const navHamburger = document.getElementById('nav-hamburger')
const myLinks = document.querySelector('.my-links')

let limit = window.matchMedia('(min-width: 768px)').matches ? 3 : 3
let isExpanded = false

navHamburger.addEventListener('click', function(){
    myLinks.classList.toggle('open');
})


function setupArticles(){

    limit = window.matchMedia('(min-width: 768px)').matches ? 3 : 3

    if (!isExpanded){
        articles.forEach((article, index) => {
            article.style.display = index < limit ? "block" : "none"
        })
    }

    viewLessBtn.style.display = isExpanded ? "block" : "none"
    viewMoreBtn.style.display = !isExpanded && articles.length > limit ? "block" : "none"
}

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
    articles.forEach(article => article.style.display = "block")
    viewLessBtn.style.display = "block"
    viewMoreBtn.style.display = "none"
})

setupArticles()
window.addEventListener('resize', setupArticles)




