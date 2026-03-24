import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterDto, LoginDto, RefreshTokenDto } from "./dto/auth.dto";
import { GoogleAuthGuard, JwtAuthGuard } from "./guards/auth.guard";
import { GetUser } from "../common/decorators/get-user.decorator";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("register")
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  refresh(@Body() dto: RefreshTokenDto, @GetUser("id") userId: string) {
    return this.authService.refreshTokens(userId, dto.refreshToken);
  }

  // Redirects user to Google consent screen
  @Get("google")
  @UseGuards(GoogleAuthGuard)
  googleLogin() {
    // Passport handles the redirect — nothing to do here
  }

  // Google redirects back here after consent
  @Get("google/callback")
  @UseGuards(GoogleAuthGuard)
  googleCallback(@Req() req: any) {
    return this.authService.googleAuth(req.user);
  }

  // Protected route — returns current logged-in user
  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@GetUser() user: any) {
    return user;
  }
}
