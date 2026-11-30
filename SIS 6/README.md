# SIS 6 - Vue Authorization System

This project extends the SIS 5 task management application with authorization.

## Requirements

- Vue 3
- Pinia auth store
- Token stored in localStorage
- Login and logout methods
- Protected Vue Router route
- Ant Design Vue components

## Demo account

```text
Username: student
Password: 1234
```

The `/tasks` route is protected. A user without a token is redirected to `/login`.

## Run

```bash
npm install
npm run dev
```
