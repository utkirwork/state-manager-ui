# Workflow Builder

Symfony workflow uchun vizual interface - MindMeister ga o'xshash workflow yaratish va boshqarish tizimi.

## 🎯 Xususiyatlar

### Frontend (React + ReactFlow)
- **Vizual Workflow Builder** - drag & drop interfeys
- **State Management** - holatlar yaratish va boshqarish
- **Transition Builder** - o'tishlar yaratish va sozlash
- **Properties Panel** - element xossalarini tahrirlash
- **JSON Import/Export** - workflow larni fayl sifatida saqlash
- **Prefix System** - kod nomlari uchun avtomatik prefix
- **Style System** - ranglar va CSS sozlamalari
- **Transition Settings** - animatsiya, ovoz va tasdiqlash

### Backend (Symfony)
- **Database Integration** - workflow, state, transition jadvallarini to'ldirish
- **API Endpoints** - workflow CRUD operatsiyalari
- **Role Management** - transition uchun rol-based access
- **JSON Processing** - frontend dan kelgan ma'lumotlarni qayta ishlash

## 🏗️ Arxitektura

```
Frontend (React)     ←→     Backend (Symfony)
├── Canvas (ReactFlow)      ├── WorkflowApiController
├── Toolbar                 ├── Entity (Workflow, State, Transition)
├── PropertiesPanel         ├── Repository
├── WorkflowSaver          └── Service
└── TransitionModal
```

## 📊 Database Schema

- `workflow` - workflow asosiy ma'lumotlari
- `state` - workflow holatlari  
- `transition` - holatlar o'rtasidagi o'tishlar
- `transition_from_state` - o'tish boshlang'ich holati
- `transition_to_state` - o'tish yakuniy holati
- `transition_permission` - o'tish uchun rollar
- `workflow_has_transition` - workflow va o'tishlar bog'lanishi

## 🚀 O'rnatish

### Frontend
```bash
cd workflow-ui
npm install
npm run dev
```

### Backend
```bash
composer install
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate
symfony server:start
```

## 🎮 Foydalanish

1. **Frontend**: http://localhost:5173
2. **Workflow yaratish**: "State Qo'shish" va transition larni ulab qo'ying
3. **Xossalarni sozlash**: elementlarni tanlab o'ng panelda tahrirlang
4. **Saqlash**: JSON yuklash yoki API orqali bazaga saqlash
5. **Yuklash**: mavjud workflow larni JSON dan ochish

## 🛠️ Texnologiyalar

- **Frontend**: React, ReactFlow, Vite, Axios
- **Backend**: Symfony, Doctrine ORM, PHP 8+
- **Database**: MySQL/PostgreSQL
- **Styling**: CSS-in-JS, React Icons

## 📝 To-Do

- [ ] Backend API ni to'liq implementatsiya qilish
- [ ] Workflow versioning
- [ ] Advanced transition conditions
- [ ] Team collaboration features
- [ ] Export to BPMN format

## 🤝 Contributing

1. Fork qiling
2. Feature branch yarating
3. Commit qiling
4. Push qiling
5. Pull Request yarating

## 📄 License

MIT License 