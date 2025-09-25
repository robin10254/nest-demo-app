import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAllTasks(): Task[] {
    return this.tasksService.findAll();
  }

  @Get(':id')
  getTask(@Param('id') id: string): Task {
    return this.tasksService.findOne(Number(id));
  }

  @Post()
  createTask(@Body() body: { title: string; description: string }): Task {
    return this.tasksService.create(body.title, body.description);
  }

  @Patch(':id')
  updateTask(@Param('id') id: string, @Body() body: Partial<Task>): Task {
    return this.tasksService.update(Number(id), body);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string): void {
    return this.tasksService.remove(Number(id));
  }
}
