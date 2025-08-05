const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
    header.addEventListener('click',() => {
        const content = header.nextElementSibling;

        content.classList.toggle('hidden');

        headers.forEach(h => {
            const otherContent = h.nextElementSibling;
            if (h !== header){
                otherContent.classList.add('hidden');
            }
        })
    })
})