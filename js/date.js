
export function getDate(name) {

    let date = new Date()
    switch(date.getDay()) {
        case 0: 
        name.textContent = 'Sunday,'
        break;
        case 1:
        name.textContent = 'Monday, '
        break;
        case 2:
        name.textContent = 'Tuesday, '
        break;
        case 3:
        name.textContent = 'Wednesnay, '
        break;
        case 4:
        name.textContent = 'Thursday,'
        break;
        case 5:
        name.textContent = 'Friday,'
        break;
        case 6:
        name.textContent = 'Saturday,'
        break;
    }
    return name
}
export function getDateNum(dateName) {

    let date = new Date()
    switch(date.getDate()) {
        case 0: 
        dateName.textContent = '0'
        break;
        case 1:
        dateName.textContent = '1'
        break;
        case 2:
        dateName.textContent = '2'
        break;
        case 3:
        dateName.textContent = '3'
        break;
        case 4:
        dateName.textContent = '4'
        break;
        case 5:
        dateName.textContent = '5'
        break;
        case 6:
        dateName.textContent = '6'
        break;
        case 7:
        dateName.textContent = '7'
        break;
        case 8:
        dateName.textContent = '8'
        break;
        case 9:
        dateName.textContent = '9'
        break;
        case 10:
        dateName.textContent = '10'
        break;
        case 11:
        dateName.textContent = '11'
        break;
        default:
            dateName.textContent = 'N'
    }
    return day
}
export function getMonth(dateName) {

    let date = new Date()
    switch(date.getMonth()) {
        case 0: 
        dateName.textContent = 'Jan'
        break;
        case 1:
        dateName.textContent = 'Feb'
        break;
        case 2:
        dateName.textContent = 'Mar'
        break;
        case 3:
        dateName.textContent = 'Apr'
        break;
        case 4:
        dateName.textContent = ' May '
        break;
        case 5:
        dateName.textContent = ' Jun '
        break;
        case 6:
        dateName.textContent = ' Jul '
        break;
        case 7:
        dateName.textContent = ' Aug '
        break;
        case 8:
        dateName.textContent = ' Sep '
        break;
        case 9:
        dateName.textContent = ' Oct '
        break;
        case 10:
        dateName.textContent = ' Nov '
        break;
        case 11:
        dateName.textContent = ' Dec '
        break;
        default:
            dateName.textContent = 'N'
    }
    return dateName
}

