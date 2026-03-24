import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

// Attach to any route that requires a logged-in user:
// @UseGuards(JwtAuthGuard)
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {}

// Attach to the Google login route — redirects user to Google
// @UseGuards(GoogleAuthGuard)
@Injectable()
export class GoogleAuthGuard extends AuthGuard("google") {}
