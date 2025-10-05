import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Inject, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserId } from '../decorator/userId.decorator.js';
import AuthGuard from '../guard/auth.guard.js';
import UserProvider from '../provider/user.service.js';
import { DRP_UserInfo, DRP_UserRegister, DRQ_RegisterUser, DRQ_UpdateUser } from '../types/user.dto.js';

@ApiTags('User')
@Controller('user')
export default class UserController {
  @Inject() private readonly userService: UserProvider;

  @ApiOperation({ summary: 'Login with existing user.' })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async loginUser(@Body() request: DRQ_RegisterUser): Promise<DRP_UserRegister> {
    return await this.userService.loginUser(request);
  }

  @ApiOperation({ summary: 'Register a new user.' })
  @HttpCode(HttpStatus.CREATED)
  @Post('register')
  async registerUser(@Body() request: DRQ_RegisterUser): Promise<DRP_UserRegister> {
    return await this.userService.registerUser(request);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve user info.' })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @Get()
  async getUser(@UserId() userId): Promise<DRP_UserInfo> {
    return await this.userService.getUser(userId);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update an existing user.' })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @Patch()
  async updateUser(@UserId() userId, @Body() request: DRQ_UpdateUser): Promise<void> {
    return await this.userService.updateUser(userId, request);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove an existing user.' })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @Delete()
  async deleteUser(@UserId() userId): Promise<void> {
    return await this.userService.deleteUser(userId);
  }
}
