<p align="center">
  <img src="https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white" />
  <img src="https://img.shields.io/badge/.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

# Task Manager — Управление пользователями и задачами

Учебный проект для демонстрации навыков работы с ASP.NET Core Web API, Entity Framework Core, PostgreSQL, Angular. Реализованы CRUD операции, INNER JOIN и LEFT JOIN запросы.

## Стек технологий

### Backend
- C# / .NET 10
- ASP.NET Core Web API
- Entity Framework Core (Code First)
- PostgreSQL

### Frontend
- Angular 17
- RxJS
- CSS (адаптивная вёрстка, карточки)

## Основной функционал

- **Пользователи** – создание, просмотр, удаление.
- **Задачи** – создание, просмотр, редактирование, удаление.
- **INNER JOIN** – получение списка задач вместе с пользователями, у которых есть задача.
- **LEFT JOIN** – получение списка пользователей, у которых нет ни одной задачи.
- **Адаптивный интерфейс** – карточки, кнопки, тени, градиенты.

## Как запустить проект

### 1. Клонировать репозиторий

```bash
git clone https://github.com/твой-username/task-manager.git
cd task-manager
```

2. Настройка базы данных (PostgreSQL)
Установи PostgreSQL, создай базу TaskManagerDb.

Выполни SQL-скрипт из папки database/schema.sql (создание таблиц Users и Tasks).

Пример скрипта:
```bash
sql
CREATE TABLE Users (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL
);

CREATE TABLE Tasks (
    Id SERIAL PRIMARY KEY,
    Title VARCHAR(200) NOT NULL,
    Description TEXT,
    Status VARCHAR(50),
    UserId INT NULL,
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE SET NULL
);
```

3. Запуск бэкенда
```bash
cd TaskManager.Api
dotnet restore
dotnet run
```

API будет доступно по адресу: https://localhost:7011

4. Запуск фронтенда
cd Fronted/task-manager-ui
npm install
ng serve
Открой браузер: http://localhost:4200

API Endpoints
Users
GET /api/users – список всех пользователей

POST /api/users – создать пользователя

DELETE /api/users/{id} – удалить пользователя

Tasks
GET /api/tasks/with-users – задачи с пользователями (INNER JOIN)

GET /api/tasks/without-tasks – пользователи без задач (LEFT JOIN)

POST /api/tasks – создать задачу

PUT /api/tasks/{id} – обновить задачу

DELETE /api/tasks/{id} – удалить задачу

GET /api/tasks/{id} – получить задачу по ID (для редактирования)

<img width="980" height="330" alt="image" src="https://github.com/user-attachments/assets/7c98dad9-33b6-410a-81f1-a07faa5621da" />
<img width="540" height="254" alt="image" src="https://github.com/user-attachments/assets/a3b98b72-fe69-47c0-affc-3c6acb4081db" />
<img width="616" height="614" alt="image" src="https://github.com/user-attachments/assets/3906ab43-9f34-44d8-9367-5ae9ee0ee0f6" />
<img width="814" height="351" alt="image" src="https://github.com/user-attachments/assets/0cac1fe7-c5c7-499a-bf98-72b51702eb76" />
<img width="572" height="606" alt="image" src="https://github.com/user-attachments/assets/438349d0-02af-4716-b928-5ed67f86b3cf" />



