import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
import { extractAllErrors } from './helper/validation';
import { SuccessResponseInterceptor } from './interceptors/success-response.interceptor';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);

  // Set global prefix for API routes
  // app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      exceptionFactory: (validationErrors) => {
        const errors = validationErrors.map((value) => {
          return extractAllErrors(value);
        });
        return new UnprocessableEntityException(...errors);
      },
    }),
  );

  // Create Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Wat2Wear API')
    .setDescription('The Wat2Wear API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  app.useGlobalInterceptors(new SuccessResponseInterceptor());

  await app.listen(configService.get('port') || 3000);
}
bootstrap();
