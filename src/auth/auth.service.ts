import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  private readonly secret = process.env.JWT_SECRET || 'your-secret-key';

  async register(email: string, password: string, name?: string) {
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10); // In a real application, you should hash the password before storing it

    // Create new user
    const newUser = await this.prisma.user.create({
      data: { email, password: hashedPassword, name, role: 'user' }, // Default role is 'user'
    });

    const token = this.generateToken(newUser.id); // Implement token generation logic
    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
      token,
    };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || user.deletedAt) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(user.id);
    return {
      user: { id: user.id, email: user.email, name: user.name },
      token,
    };
  }

  private generateToken(userId: number) {
    const payload = { userId };
    const token = jwt.sign(payload, this.secret , {
      expiresIn: '7d',
    });
    return token;
  }

  async validateToken(token: string): Promise<{ userId: number }> {
    try {
      const decoded = jwt.verify(token, this.secret) as {
        userId: number;
      };
      return decoded;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
