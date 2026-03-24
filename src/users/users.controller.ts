import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { JwtAuthGuard } from "../auth/guards/auth.guard";
import { GetUser } from "../common/decorators/get-user.decorator";

@Controller("users")
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get("profile")
  getProfile(@GetUser("id") userId: string) {
    return this.usersService.findOne(userId);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.usersService.findOne(id);
  }

  @Patch("profile")
  updateProfile(
    @GetUser("id") userId: string,
    @Body() body: { name?: string; avatar?: string },
  ) {
    return this.usersService.updateProfile(userId, body);
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.usersService.deleteUser(id);
  }
}
