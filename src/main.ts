import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS để frontend có thể gọi API
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Backend đang chạy tại http://localhost:${port}`);
  console.log(`📚 API endpoints:`);
  console.log(`   POST /auth/register - Đăng ký`);
  console.log(`   POST /auth/login - Đăng nhập`);
  console.log(`   POST /auth/forgot-password - Quên mật khẩu`);
  console.log(`   POST /auth/reset-password - Đặt lại mật khẩu`);
  console.log(`   POST /auth/profile - Xem thông tin user (cần JWT token)`);
}

bootstrap();
