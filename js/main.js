const toggleBurgerMenu = () => {
    const burgerMenu = $('#burger-menu')
    const body = $('body')
    body.css('overflow') == 'hidden' ? body.css('overflow', 'visible') : body.css('overflow', 'hidden')
    burgerMenu.toggle('')
}

const toggleDropdown = (dropdownId) => {
    const dropdown = $(`#${dropdownId}`)
    dropdown.toggle('')
}