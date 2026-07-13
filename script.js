document.querySelectorAll('#faq > div').forEach((item) => {
    item.addEventListener('click', () => {
        item.classList.toggle('open');
    })
})

