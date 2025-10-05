import { DB_GroupRepetitiveSchedule, DB_ScheduleReaction, Nothing, Role } from '@common/index';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  ParseBoolPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiExtraModels, ApiOkResponse, ApiOperation, ApiParam, ApiTags, refs } from '@nestjs/swagger';
import { ObjectId } from 'mongodb';
import Roles from '../decorator/roles.decorator.js';
import { UserId } from '../decorator/userId.decorator.js';
import AuthGuard from '../guard/auth.guard.js';
import GroupGuard from '../guard/group.guard.js';
import ParseMongoIdPipe from '../pipe/mongoId.pipe.js';
import GroupProvider from '../provider/group.service.js';
import GroupMemberProvider from '../provider/group.user.service.js';
import {
  DRP_CreateGroup,
  DRP_GetGroup,
  DRP_GroupBaseSchedule,
  DRP_GroupChat,
  DRP_GroupHistory,
  DRP_GroupRepetitiveSchedule,
  DRQ_AddUserGroup,
  DRQ_CreateGroup,
  DRQ_GroupChat,
  DRQ_GroupHistory,
  DRQ_GroupRepetitiveSchedule,
  DRQ_GroupSchedule,
  DRQ_GroupScheduleUpdate,
  DRQ_ScheduleReaction,
  DRQ_UpdateGroup,
  DRQ_UpdateUserGroup,
} from '../types/group.dto.js';
import { DRQ_GroupTokenWithMemberName, DR_GroupToken } from '../types/user.dto.js';

@Controller('group')
export default class GroupController {
  @Inject() private readonly groupService: GroupProvider;
  @Inject() private readonly groupUserService: GroupMemberProvider;

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new group.' })
  @ApiTags('Group')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @Post()
  async createGroup(@Body() body: DRQ_CreateGroup, @UserId() userId): Promise<DRP_CreateGroup> {
    return await this.groupService.createGroup(body.name, body.memberName, userId);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve all group information.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('Group')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id')
  async getGroup(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<DRP_GetGroup> {
    return await this.groupService.getGroup(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update group name.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('Group')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Patch(':_id')
  async updateGroup(@Param('_id', ParseMongoIdPipe) _id: ObjectId, @Body() request: DRQ_UpdateGroup): Promise<Nothing> {
    return await this.groupService.updateGroupName(_id, request.name);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove a group.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('Group')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Delete(':_id')
  async deleteGroup(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<Nothing> {
    return await this.groupService.deleteGroup(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve the groups name.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('Group')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id/name')
  async getName(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<{ name: string }> {
    return { name: await this.groupService.getGroupName(_id) };
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve a token to join a group.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupMember')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id/token')
  async getGroupToken(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<DR_GroupToken> {
    return await this.groupService.getGroupToken(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Join a group by sending a token.' })
  @ApiTags('GroupMember')
  @UseGuards(AuthGuard)
  @Post('token')
  async enterGroupWithToken(@Body() body: DRQ_GroupTokenWithMemberName, @UserId() userId): Promise<Nothing> {
    return await this.groupUserService.addUserToGroupByToken(body.access_token, userId, body.memberName);
  }

  @ApiBearerAuth()
  @ApiOperation({ deprecated: true, summary: 'Use /group/token instead' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupMember')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Post(':_id/user')
  async addUserToGroup(@Param('_id', ParseMongoIdPipe) _id: ObjectId, @Body() request: DRQ_AddUserGroup): Promise<Nothing> {
    return await this.groupUserService.addUserToGroup(request.userId, _id, request.name, request.role);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove a user from a group.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiParam({ name: 'userId', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupMember')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Delete(':_id/user/:userId')
  async removeUserFromGroup(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('userId', ParseMongoIdPipe) userId: ObjectId,
  ): Promise<Nothing> {
    return await this.groupUserService.removeUserFromGroup(userId, _id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a user from a group.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiParam({ name: 'userId', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupMember')
  @Roles([Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Patch(':_id/user/:userId')
  async updateUserFromGroup(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('userId', ParseMongoIdPipe) userId: ObjectId,
    @Body() body: DRQ_UpdateUserGroup,
  ): Promise<Nothing> {
    return await this.groupUserService.updateUserFromGroup(userId, _id, { memberName: body.name, role: body.role });
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve all stored group history elements (equals a run).' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupHistory')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id/history')
  async getHistory(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<DRP_GroupHistory[]> {
    return await this.groupService.getGroupHistory(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a new group history element to the database.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupHistory')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Post(':_id/history')
  async addHistoryElement(@Param('_id', ParseMongoIdPipe) _id: ObjectId, @Body() body: DRQ_GroupHistory): Promise<Nothing> {
    return await this.groupService.addHistoryElement(_id, body);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove a group history element.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiParam({ name: 'historyId', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupHistory')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Delete(':_id/history/:historyId')
  async deleteHistoryElement(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('historyId', ParseMongoIdPipe) historyId: ObjectId,
  ): Promise<void> {
    return await this.groupService.deleteGroupHistoryElement(_id, historyId);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve all group chat messages.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupChat')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id/chat')
  async getChat(@Param('_id', ParseMongoIdPipe) _id: ObjectId): Promise<DRP_GroupChat[]> {
    return await this.groupService.getGroupChat(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a group chat message.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupChat')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Post(':_id/chat')
  async addChatElement(@Param('_id', ParseMongoIdPipe) _id: ObjectId, @Body() body: DRQ_GroupChat): Promise<Nothing> {
    return await this.groupService.addGroupChatMessage(_id, body);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retrieve all group schedules.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiExtraModels(DRP_GroupBaseSchedule, DRP_GroupRepetitiveSchedule)
  @ApiOkResponse({
    schema: { anyOf: refs(DRP_GroupBaseSchedule, DRP_GroupRepetitiveSchedule) },
  })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Get(':_id/schedule')
  async getSchedules(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
  ): Promise<(DRP_GroupBaseSchedule | DRP_GroupRepetitiveSchedule)[]> {
    return await this.groupService.getGroupSchedules(_id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a single group schedule.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Post(':_id/schedule')
  async addScheduleElement(@Param('_id', ParseMongoIdPipe) _id: ObjectId, @Body() body: DRQ_GroupSchedule): Promise<Nothing> {
    return await this.groupService.addGroupSchedule(_id, body);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Set the users reaction on a group schedule.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiParam({ name: 'scheduleId', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Put(':_id/schedule/:scheduleId/reaction')
  async putScheduleReaction(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('scheduleId', ParseMongoIdPipe) scheduleId: ObjectId,
    @Body() body: DRQ_ScheduleReaction,
    @UserId() userId,
  ): Promise<Nothing> {
    return await this.groupService.putScheduleReaction(_id, userId, scheduleId, body.reaction);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a single group schedule.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Patch(':_id/schedule/:scheduleId')
  async updateScheduleElement(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('scheduleId', ParseMongoIdPipe) scheduleId: ObjectId,
    @Body() body: DRQ_GroupScheduleUpdate,
  ): Promise<Nothing> {
    const updatedReactions: DB_ScheduleReaction[] = body.reactions.map((reaction) => ({
      userId: reaction.userId,
      reaction: reaction.reaction,
    }));
    const updatedBody: Partial<DB_GroupRepetitiveSchedule> = {
      ...body,
      reactions: updatedReactions,
    };
    return await this.groupService.updateGroupSchedule(_id, scheduleId, updatedBody);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove a single or repetitive group schedule.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiParam({ name: 'scheduleId', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Delete(':_id/schedule/:scheduleId')
  async deleteScheduleElement(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Param('scheduleId', ParseMongoIdPipe) scheduleId: ObjectId,
    @Query('delRepetitive', ParseBoolPipe) delRepetitive?: boolean,
  ): Promise<Nothing> {
    return await this.groupService.deleteGroupScheduleElement(_id, scheduleId, delRepetitive);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a repetitive group Schedule.' })
  @ApiParam({ name: '_id', required: true, description: 'MongoDB ObjectId', type: 'string' })
  @ApiTags('GroupSchedule')
  @Roles([Role.MEMBER, Role.ADMIN])
  @UseGuards(AuthGuard, GroupGuard)
  @Post(':_id/rep_schedule')
  async addRepetitiveScheduleElements(
    @Param('_id', ParseMongoIdPipe) _id: ObjectId,
    @Body() body: DRQ_GroupRepetitiveSchedule,
  ): Promise<Nothing> {
    return await this.groupService.addGroupRepetitiveSchedule(_id, body);
  }
}
