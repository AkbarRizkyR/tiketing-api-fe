export const useDarkMode = () => {
    const isDark = useState('darkMode', () => false)

    const toggle = () => {
        isDark.value = !isDark.value

        if (isDark.value) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }

    const init = () => {
        const theme = localStorage.getItem('theme')

        if (theme === 'dark') {
            isDark.value = true
            document.documentElement.classList.add('dark')
        }
    }

    return { isDark, toggle, init }
}
