# API Backend Spec (Node.js/Express Example)

## Auth/Users
- POST `/api/register` (username, password, email, fullname, phone)
- POST `/api/login` (username, password)
- POST `/api/reset_password` (email)
- POST `/api/change_password` (token, old, new)

## Video
- POST `/api/upload_video` (token, title, desc, file)
- GET `/api/videos` (query params: filter, search, etc.)
- GET `/api/video/:id`
- DELETE `/api/video/:id` (admin only)

## Ads
- GET `/api/ads` (ทุก user)
- POST `/api/admin/ads` (admin only)
- DELETE `/api/admin/ads/:id` (admin only)

## Chat
- WebSocket `/ws/chat` (real-time)
- หรือ REST GET `/api/chat/history`, POST `/api/chat/send`

## Admin
- GET `/api/admin/dashboard` (ยอดขาย, สถิติ, ฯลฯ)
- GET `/api/admin/users`

## ตัวอย่าง Express Route (Node.js)
```js
const express = require('express');
const router = express.Router();
router.post('/api/register', (req,res)=>{ /* register logic */ });
router.post('/api/login', (req,res)=>{ /* login logic */ });
router.post('/api/upload_video', (req,res)=>{ /* handle file and save */ });
router.get('/api/ads', (req,res)=>{ /* show all ads */ });
router.post('/api/admin/ads', (req,res)=>{ /* admin create ads */ });
module.exports = router;
```