# Hotel Booking Backend API

Backend API cho hệ thống đặt phòng khách sạn được xây dựng bằng NestJS.

## Cài đặt

```bash
# Cài đặt dependencies
npm install

# Hoặc sử dụng yarn
yarn install
```

## Cấu hình

Tạo file `.env` trong thư mục `be/` với nội dung:

```env
# Database
DB_TYPE=sqlite
DB_DATABASE=database.sqlite

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h

# Application
PORT=3000
NODE_ENV=development
```

## Chạy ứng dụng

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

Server sẽ chạy tại `http://localhost:3000`

## API Endpoints

### Authentication

#### 1. Đăng ký (Register)
- **POST** `/auth/register`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "Nguyen",
  "lastName": "Van A"
}
```
- **Response:**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "Nguyen",
    "lastName": "Van A",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 2. Đăng nhập (Login)
- **POST** `/auth/login`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "Nguyen",
    "lastName": "Van A"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 3. Quên mật khẩu (Forgot Password)
- **POST** `/auth/forgot-password`
- **Body:**
```json
{
  "email": "user@example.com"
}
```
- **Response:**
```json
{
  "message": "Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu",
  "resetToken": "abc123..." // Chỉ trong development mode
}
```

#### 4. Đặt lại mật khẩu (Reset Password)
- **POST** `/auth/reset-password`
- **Body:**
```json
{
  "token": "reset-token-from-email",
  "password": "newPassword123"
}
```
- **Response:**
```json
{
  "message": "Mật khẩu đã được đặt lại thành công"
}
```

#### 5. Xem thông tin profile (Protected)
- **POST** `/auth/profile`
- **Headers:**
```
Authorization: Bearer <access_token>
```
- **Response:**
```json
{
  "id": 1,
  "email": "user@example.com"
}
```

## Cấu trúc Project

```
be/
├── src/
│   ├── auth/              # Module xác thực
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── guards/       # Auth guards
│   │   ├── strategies/   # Passport strategies
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── users/            # Module quản lý user
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── entities/         # Database entities
│   │   └── user.entity.ts
│   ├── database/         # Database configuration
│   │   └── database.module.ts
│   ├── app.module.ts     # Root module
│   └── main.ts           # Entry point
├── package.json
├── tsconfig.json
└── nest-cli.json
```

## Công nghệ sử dụng

- **NestJS** - Framework Node.js
- **TypeORM** - ORM cho database
- **SQLite** - Database (có thể thay bằng PostgreSQL/MySQL)
- **JWT** - Xác thực token
- **Passport** - Authentication middleware
- **bcrypt** - Hash mật khẩu
- **class-validator** - Validation DTOs

## Lưu ý

1. **Reset Password Token**: Hiện tại token được log ra console trong development mode. Trong production, bạn cần tích hợp email service để gửi token qua email.

2. **Database**: Đang sử dụng SQLite cho dễ phát triển. Có thể thay đổi sang PostgreSQL hoặc MySQL bằng cách sửa file `database.module.ts`.

3. **JWT Secret**: Nhớ thay đổi `JWT_SECRET` trong production để bảo mật.

4. **CORS**: CORS đã được cấu hình để frontend ở `http://localhost:5173` có thể gọi API. Nhớ cập nhật khi deploy production.

## Scripts

- `npm run start:dev` - Chạy ở chế độ development với hot-reload
- `npm run build` - Build project
- `npm run start:prod` - Chạy production build
- `npm run lint` - Chạy ESLint
- `npm run format` - Format code với Prettier
