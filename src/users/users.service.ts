import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Equal, Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';
import { UploadService } from '../upload/upload.service';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth/auth.service';
import comparePassword from '../auth/helper/comparePassword';
import hashPassword from '../auth/helper/hashPassword';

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
      const result = await this.handleImageUpdate(user, image);

      // check if result is array
      const finalResult = Array.isArray(result) ? result[0] : result;

      const updatedUserData: Partial<User> = {
        ...user, // merge existing user
        imageUrl: finalResult?.imageUrl,
        imageFileId: finalResult?.imageFileId,
      };

      // Using save() instead of update() because require to return the new data
      const { password, ...newUser } =
        await this.userRepository.save(updatedUserData);

      return newUser;
    }

    const updatedUserData: Partial<User> = {
      name: updateUserDto?.name ?? user.name,
      email: updateUserDto?.email ?? user.email,
      details: updateUserDto?.details
        ? { ...user.details, ...updateUserDto.details }
        : user.details,
      imageFileId: updateUserDto?.imageFileId ?? user.imageFileId,
      imageUrl: updateUserDto?.imageUrl ?? user.imageUrl,
      refreshToken: updateUserDto?.refreshToken ?? user.refreshToken,
      ...user,
    };

    if (updateUserDto?.password && updateUserDto?.oldPassword) {
      const isPasswordMatch = await comparePassword(
        updateUserDto.oldPassword,
        user.password,
      );

      if (!isPasswordMatch) {
        throw new UnauthorizedException('Invalid credentials');
      }
    }

    if (updateUserDto?.password) {
      updatedUserData.password = await hashPassword(updateUserDto.password);
    }

    return await this.userRepository.update(user.id, updatedUserData);
  }

  async remove(id: number) {
    const user = await this.findOneOrFail(id);
    return await this.userRepository.softDelete(user);
  }

  async handleImageUpdate(user: User, image: Express.Multer.File) {
    if (!user.imageUrl || !user.imageFileId) {
      return await this.uploadService.uploadImage([image], User.path_name);
    } else {
      return await this.uploadService.replaceImage(
        user.imageFileId,
        image,
        User.path_name,
      );
    }
  }

  async updateRefreshToken(id: number, refreshToken: string) {
    const user = await this.findOneOrFail(id);
    return await this.userRepository.update(user.id, { refreshToken });
  }
}
