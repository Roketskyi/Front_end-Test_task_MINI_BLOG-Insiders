# 🎨 Frontend - Next.js Application

> Сучасний UI для міні-блогу з TailwindCSS та TypeScript

## 📦 Технології

- **Next.js 14** - React фреймворк (App Router)
- **TypeScript** - Типізація
- **TailwindCSS** - Стилізація
- **Axios** - HTTP клієнт
- **React Context** - Управління станом

## 🚀 Запуск

```bash
# 1. Встановити залежності
npm install

# 2. Налаштувати .env.local (див. нижче)

# 3. Запустити сервер
npm run dev
```

**Додаток:** http://localhost:3000

## ⚙️ Конфігурація (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 📂 Структура

```
src/
├── app/              # Сторінки (App Router)
│   ├── page.tsx      # Головна
│   ├── login/        # Вхід
│   ├── register/     # Реєстрація
│   ├── posts/[id]/   # Детальна сторінка
│   └── admin/        # Адмін-панель
├── components/       # UI компоненти
├── contexts/         # React Context
├── services/         # API сервіси
└── lib/              # Утиліти
```

## 📱 Сторінки

### Публічні
```
/                 # Головна (список постів)
/posts/:id        # Детальна сторінка
/login            # Вхід
/register         # Реєстрація
```

### Адмін (🔒)
```
/admin                    # Адмін-панель
/admin/posts/create       # Створення поста
/admin/posts/edit/:id     # Редагування
```

## 🎨 Стилізація

**TailwindCSS** з кастомними класами:

```css
.btn-primary      # Основна кнопка
.btn-secondary    # Вторинна кнопка
.btn-danger       # Видалення
.input-field      # Поле вводу
.card             # Картка
```

**Кольори:**
- Primary: `#0284c7` (синій)
- Градієнти для фонів
- Тіні для карток

## 🔐 Автентифікація

**AuthContext** для управління станом:

```typescript
const { user, login, register, logout, isAdmin } = useAuth();
```

**Захист маршрутів:**
- Перевірка `user` в `useEffect`
- Redirect на `/login` якщо не авторизований
- Перевірка ролі для адмін-панелі

## 📡 API Сервіси

**authService**
```typescript
register(data)      # Реєстрація
login(data)         # Вхід
logout()            # Вихід
```

**postsService**
```typescript
getAllPosts()           # Всі пости
getPostById(id)         # Один пост
createPost(data)        # Створити
updatePost(id, data)    # Оновити
deletePost(id)          # Видалити
```

## 📝 Команди

```bash
npm run dev      # Розробка
npm run build    # Білд
npm start        # Продакшн
```

## 🎯 Особливості

- ✅ Адаптивний дизайн (mobile-first)
- ✅ Server/Client Components
- ✅ TypeScript типізація
- ✅ Loading states
- ✅ Error handling
- ✅ JWT автентифікація
- ✅ Захист маршрутів
