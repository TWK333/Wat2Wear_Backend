import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { User } from '../../users/entities/user.entity';
import { UserSetting } from '../../user-settings/entities/user-setting.entity';
import * as bcrypt from 'bcrypt';

export default class UsersSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const userSettingRepository = dataSource.getRepository(UserSetting);

    // Check if users already exist
    const existingUsers = await userRepository.count();
    if (existingUsers > 0) {
      console.log('Users already exist, skipping seeder');
      return;
    }

    console.log('Creating sample users...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const adminUser = userRepository.create({
      name: 'Admin User',
      email: 'admin@wat2wear.com',
      password: adminPassword,
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      details: {
        height: 175,
        weight: 70,
        age: 30,
        style: 'casual',
        preferences: ['comfort', 'style', 'practicality'],
      },
    });
    await userRepository.save(adminUser);

    // Create admin user settings
    const adminSettings = userSettingRepository.create({
      user: adminUser,
      allowNotification: true,
    });
    await userSettingRepository.save(adminSettings);

    // Create test user
    const testPassword = await bcrypt.hash('test123', 12);
    const testUser = userRepository.create({
      name: 'Test User',
      email: 'test@wat2wear.com',
      password: testPassword,
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      details: {
        height: 165,
        weight: 55,
        age: 25,
        style: 'elegant',
        preferences: ['fashion', 'trendy', 'comfort'],
      },
    });
    await userRepository.save(testUser);

    // Create test user settings
    const testSettings = userSettingRepository.create({
      user: testUser,
      allowNotification: false,
    });
    await userSettingRepository.save(testSettings);

    // Create demo user
    const demoPassword = await bcrypt.hash('demo123', 12);
    const demoUser = userRepository.create({
      name: 'Demo User',
      email: 'demo@wat2wear.com',
      password: demoPassword,
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      details: {
        height: 180,
        weight: 75,
        age: 28,
        style: 'sporty',
        preferences: ['athletic', 'comfort', 'durability'],
      },
    });
    await userRepository.save(demoUser);

    // Create demo user settings
    const demoSettings = userSettingRepository.create({
      user: demoUser,
      allowNotification: true,
    });
    await userSettingRepository.save(demoSettings);

    console.log('✅ Users seeded successfully!');
    console.log('📋 Created users:');
    console.log('   - Admin User (admin@wat2wear.com / admin123)');
    console.log('   - Test User (test@wat2wear.com / test123)');
    console.log('   - Demo User (demo@wat2wear.com / demo123)');
  }
}
