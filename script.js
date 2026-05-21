// Добавляем кнопку переключения темы
const toggleTheme = () => {
    document.body.classList.toggle('dark-theme');
};

// Создаём кнопку
const themeButton = document.createElement('button');
themeButton.textContent = 'Тёмная тема';
themeButton.onclick = toggleTheme;
document.body.appendChild(themeButton);

// Стили для тёмной темы (добавить в CSS)
/*
.dark-theme .header { background: #2E7D32; }
.dark-theme .sidebar { background: #424242; color: white; }
.dark-theme .footer { background: #1B1B1B; }
*/