import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await this.usersService.validatePassword(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      return null;
    }

    const { password: _, ...result } = user;
    return result;
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findOneByEmail(
      registerDto.email,
    );
    if (existingUser) {
      throw new ConflictException('Email đã được sử dụng');
    }

    const user = await this.usersService.create(registerDto);
    const { password: _, ...result } = user;

    const payload = { email: user.email, sub: user.id };
    return {
      user: result,
      access_token: this.jwtService.sign(payload),
    };
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      user,
      access_token: this.jwtService.sign(payload),
    };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findOneByEmail(
      forgotPasswordDto.email,
    );

    if (!user) {
      // Trả về thành công để không lộ thông tin user tồn tại hay không
      return {
        message:
          'Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu',
      };
    }

    // Tạo reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetPasswordExpires = new Date();
    resetPasswordExpires.setHours(resetPasswordExpires.getHours() + 1); // Token hết hạn sau 1 giờ

    await this.usersService.updateResetPasswordToken(
      user.email,
      resetToken,
      resetPasswordExpires,
    );

    // TODO: Gửi email với reset token
    // Trong môi trường production, bạn sẽ gửi email với link reset
    // Ví dụ: `${FRONTEND_URL}/reset-password?token=${resetToken}`
    
    console.log(`Reset token cho ${user.email}: ${resetToken}`);
    console.log(`Link reset: http://localhost:5173/reset-password?token=${resetToken}`);

    return {
      message:
        'Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu',
      // Chỉ trả về token trong development
      ...(this.configService.get('NODE_ENV') === 'development' && {
        resetToken,
      }),
    };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.usersService.findByResetToken(
      resetPasswordDto.token,
    );

    if (!user) {
      throw new BadRequestException('Token không hợp lệ hoặc đã hết hạn');
    }

    await this.usersService.updatePassword(user.id, resetPasswordDto.password);

    return {
      message: 'Mật khẩu đã được đặt lại thành công',
    };
  }
}
