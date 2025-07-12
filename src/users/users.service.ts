import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Equal, Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';
import { UploadService } from '../upload/upload.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly uploadService: UploadService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto);
    return await this.userRepository.save(user);
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return this.userRepository.findOne({ where: { id: Equal(id) } });
  }

  async findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      return result;
    });
  }

  findByEmail(email: string) {
    return this.userRepository.findOne({ where: { email: Equal(email) } });
  }

  async findByEmailOrFail(email: string) {
    return this.findByEmail(email).then((result) => {
      if (!result) {
        throw new NotFoundException(`User with email ${email} not found`);
      }
      return result;
    });
  }

  async update(
    id: number,
    image?: Express.Multer.File,
    updateUserDto?: UpdateUserDto,
  ) {
    if (!image && !updateUserDto) {
      throw new BadRequestException('No data provided for update');
    }

    const user: any = await this.findOneOrFail(id);

    if (image) {
      return await this.handleImageUpdate(user, image);
    }

    const updatedUserData: Partial<User> = {
      name: updateUserDto?.name ?? user.name,
      email: updateUserDto?.email ?? user.email,
      details: updateUserDto?.details
        ? { ...user.details, ...updateUserDto.details }
        : user.details,
    };

    if (updateUserDto?.password) {
      updatedUserData.password = await bcrypt.hash(
        updateUserDto.password,
        await bcrypt.genSalt(12),
      );
    }

    return await this.userRepository.update(user.id, updatedUserData);
  }

  async remove(id: number) {
    const user = await this.findOneOrFail(id);
    return await this.userRepository.softDelete(user);
  }

  async handleImageUpdate(user: User, image: Express.Multer.File) {
    let result;
    if (!user.imageUrl || !user.imageFileId) {
      result = await this.uploadService.uploadImage([image], User.path_name);
    } else {
      result = await this.uploadService.replaceImage(
        user.imageFileId,
        image,
        User.path_name,
      );
    }
    const updatedUserData: Partial<User> = {
      imageUrl: result.imageUrl,
      imageFileId: result.imageFileId,
    };

    return await this.userRepository.update(user.id, updatedUserData);
  }

  async updateRefreshToken(id: number, refreshToken: string) {
    const user = await this.findOneOrFail(id);
    return await this.userRepository.update(user.id, { refreshToken });
  }
}
