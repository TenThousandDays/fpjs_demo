# Демо использования библиотеки FingerprintJS

## 1. Предв. требования
* NodeJS (>=26.1.0)
* npm (>=11.13.0)

## 2. Сборка и запуск стенда

1) Выполнить команды в терминале:
```bash
// Создать папку проекта
mkdir -p fpjs_demo && cd fpjs_demo

// Инициализировать npm-проект
npm init -y

// Установить зависимости
npm install @fingerprintjs/fingerprintjs && npm install vite --save-dev
```
2) Изменить файл `package.json`: добавить ключ `"dev": "vite"` в JSON-секцию `scripts`
> Создать ее, если отсутствует

3) Загрузить файлы исходного кода веб-страницы: `index.html` и `src/main.js`

4) Запустить локальный сервер:
```bash
npm run dev
```

5) Открыть страницу в исследуемом браузере: `http://localhost:5173` (адрес по умолчанию)
