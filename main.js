document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    const toggleBtn = document.querySelector('#button-theme')
    toggleBtn.addEventListener('click', toggleTheme)
    const collapseHeaders = document.querySelectorAll('.colapse-header')      
    collapseHeaders.forEach(header => {
    		header.addEventListener('click', function() {
          const block = this.parentElement
          block.classList.toggle('active')
      })
  	})
    if (collapseHeaders.length > 0) {
        collapseHeaders[0].parentElement.classList.add('active')
    }
    const myButton = document.getElementById('buttonOnmouse')
    myButton.addEventListener('click', function() {
        alert('Важная информация, сайт будет дополняться и меняться, спасибо за понимание.')
    })
})

function initTheme() {
  const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('theme', 'dark')
    } else {
        document.documentElement.removeAttribute('theme')
        localStorage.setItem('theme', 'light')
    }
}

function toggleTheme() {
    if (document.documentElement.hasAttribute('theme')) {
        document.documentElement.removeAttribute('theme')
        localStorage.setItem('theme', 'light')
    } else {
        document.documentElement.setAttribute('theme', 'dark')
        localStorage.setItem('theme', 'dark')
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const translations = {
        'ru': {
            'headerName': 'Гетман Николай Денисович',
            'headerTitle': 'Junior Frontend Developer',
            'headerContentText1': 'Обо мне',
            'headerContentText2': '2. Стек технологий', 
            'headerContentText3': '3. Мои проекты',
            'headerContentText4': '4. Компании в которых работал',
            'headerContentText5': '5. Отзывы',
            'contentText1': `Я начинающий фронтенд разработчик, мечтающий о крепкой позиции на it рынке.\n\nПрограммирование ещё с малых лет привлекало меня, как и другие компьютерные технологии, меня вдохновляли аниме и фильмы жанра киберпанк 2000-х годов, но к сожалению в возрасте 15 лет, я побоялся сделать шаг на путь к своей мечте, выбрав другую техническую специальность.\n\nСо временем проработав во многих сферах, понял что не могу заниматься чем-то только ради денег в итоге вспомнил о давно позабытой мечте, но на этот раз решил не сдаваться и покорять рынок цифровых технологий, с желанием вносить свой вклад в будущее человечества и бизнеса.`,
            'contentText2': `Действующий: HTML5, CSS, SCSS, JavaScript, React, GIT.\n\nПланирую выучить:Vue, TypeScript, Node.js, Webpack, Redux.\n\nДополнительный: Figma, Tilda.\n\nЯ планирую дальше развиваться, получать более глубокие знания и навыки с этими инструментами.`,
            'contentText3': `Коммерция Лендинги Пет проекты и пр.`,
            'contentText4': `Наименование Что делал и чему научился сколько лет отработал`,
            'contentText5': 'Отзывы и проекты видоизменить',
            'footerContacts': 'Мои контакты'						
        },
        'en': {
            'headerName': 'Getman Nikolay Denisovich',
            'headerTitle': 'Junior Frontend Developer',
            'headerContentText1': '1. About Me',
            'headerContentText2': '2. Technology Stack',
            'headerContentText3': '3. My Projects', 
            'headerContentText4': '4. Companies I Worked For',
            'headerContentText5': '5. Reviews',
            'contentText1': `I am a beginner frontend developer dreaming of a strong position in the IT market.\n\nProgramming has attracted me since childhood, as have other computer technologies. I was inspired by anime and cyberpunk films from the 2000s, but unfortunately at the age of 15, I was afraid to take the step towards my dream and chose another technical specialty.\n\nOver time, having worked in many fields, I realized that I cannot do something just for money, and eventually remembered my long-forgotten dream. This time I decided not to give up and conquer the digital technology market, with a desire to contribute to the future of humanity and business.`,
            'contentText2': `Current: HTML5, CSS, SCSS, JavaScript, React, GIT.\n\nPlanning to learn: Vue, TypeScript, Node.js, Webpack, Redux.\n\nAdditional: Figma, Tilda.\n\nI plan to continue developing, gaining deeper knowledge and skills with these tools.`,
            'contentText3': `E-commerce Landing pages Pet projects`,
            'contentText4': `Company name What I did and what I learned Years worked`,
            'contentText5': 'Reviews and projects to be modified',
            'footerContacts': 'My Contacts'
        }
    }
    const toggleButton = document.getElementById('english-russian_language')
    let currentLang = 'ru'

    function applyLanguage(lang) {
        document.documentElement.lang = lang
        toggleButton.textContent = lang ==='ru' ? 'EN' : 'RU'
        const elements = document.querySelectorAll('[data-i18n]')
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n')
            element.textContent = translations[lang][key]
        })

    }
    toggleButton.addEventListener('click', function() {
        currentLang = currentLang === 'ru' ? 'en' : 'ru'
        applyLanguage(currentLang)
    })
    applyLanguage(currentLang)
})

const burgerButton = document.getElementById('burgerButton')
const dropupMenu = document.getElementById('dropupMenu')

burgerButton.addEventListener('click', function(e) {
    e.stopPropagation() 
    this.classList.toggle('active')
    dropupMenu.classList.toggle('active')
});

document.addEventListener('click', function(e) {
    if (!burgerButton.contains(e.target) && !dropupMenu.contains(e.target)) {
        burgerButton.classList.remove('active')
        dropupMenu.classList.remove('active')
    }
})
dropupMenu.addEventListener('click', function(e) {
    e.stopPropagation()
})

const shareFunctions = {
    vk: (url) => {
        window.open(`https://vk.com/share.php?url=${encodeURIComponent(url)}`, '_blank')
    },
    telegram: (url) => {
        window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}`, '_blank')
    },
    twitter: (url) => {
        const text = 'Портфолио junior frontend developer';
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`, '_blank')
    },
    viber: (url) => {
        window.open(`viber://forward?text=${encodeURIComponent(url)}`, '_blank')
    },
    whatsapp: (url) => {
        const text = 'Портфолио junior frontend developer';
        window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, '_blank')
    },
    reddit: (url) => {
        window.open(`https://reddit.com/submit?url=${encodeURIComponent(url)}`, '_blank')
    }
}   // скопировать ссылку проекта

document.querySelectorAll('.share-btn[data-social]').forEach(button => {
    button.addEventListener('click', function() {
        const socialNetwork = this.getAttribute('data-social')
        const url = this.getAttribute('data-url') || window.location.href
        if(shareFunctions[socialNetwork]) {
            shareFunctions[socialNetwork](url)
        }
    })
})

document.getElementById('copyButton').addEventListener('click', function() {
    const url = this.getAttribute('data-url') || window.location.href
    navigator.clipboard.writeText(url).then(() => {
        const originalText = this.textContent
        this.textContent = 'Скопировано'
        this.style.backround = '#4CAF50'

        setTimeout(() => {
            this.textContent = originalText
            this.style.background = ''
        }, 2000)
    }).catch(err => {
        console.error('Ошибка копирования:', err)
        alert('Не удалось скопировать ссылку')
    })
})

function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'))
            this.classList.add('active')
            const filter = this.getAttribute('data-filter')
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block'
                    setTimeout(() => {
                        card.style.opacity = '1'
                        card.style.transform = 'scale(1)'
                    }, 50)
                } else {
                    card.style.opacity = '0'
                    card.style.transform = 'scale(0.8)'
                    setTimeout(() => {
                        card.style.display = 'none'
                    }, 300)
                }
            })
        })
    })
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initPortfolioFilters()
})