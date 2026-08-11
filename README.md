# PHOTO.HUB — Frontend Monorepo

Микрофронтенд-платформа для публикации и просмотра фотогалереи. Построена на архитектуре **Webpack 5 Module Federation**, **React 18**, **Material UI (MUI v5)** и взаимодействует с бэкендом на **FastAPI**.

---

## 📁 Структура монорепозитория

Проект использует **NPM Workspaces** и разделен на три основных сервиса:

```text
micro-market/
├── shell/             # [Host] Главное контейнерное приложение (Маршрутизация, Auth Layout)
├── gallery/           # [Remote] Микрофронтенд фотогалереи (PhotoGrid, Cards, Modals)
├── shared-ui/         # [Shared Package] Общие UI-компоненты, AuthContext, Axios apiClient
├── docker-compose.yml # Запуск всего стека через Docker
├── nginx.conf         # Конфигурация веб-сервера Nginx
└── package.json       # Корневой манифест с NPM Workspaces и глобальными скриптами
```

## 1. Переменные окружения (Environment)
Перед запуском убедитесь, что клиент знает URL бэкенда FastAPI.

Создайте файл .env в корне проекта (или укажите переменные среды):
REACT_API_URL=http://localhost:8000

## 2. Инструкция по запуску (для Разработчиков)
   
Требования:

Node.js: >=18.x (Скачать Node.js)
npm: >=9.x (поставляется вместе с Node.js)

# Шаг 1: Установка всех зависимостей
Выполните одну команду в корне монорепозитория. Она автоматически установит пакеты для всех воркспейсов (shell, gallery, shared-ui):
```Bash
npm install
```
# Шаг 2: Запуск в режиме разработки (Dev Mode)
Для одновременного запуска автосборки пакета shared-ui и dev-серверов микрофронтендов выполните:
```Bash
npm run dev
```

### 3. Запуск через Docker Compose
Если вы хотите запустить фронтенд-часть без локальной установки Node.js:

```Bash
docker-compose up --build
```
После завершения сборки приложение будет доступно на http://localhost:3000.

