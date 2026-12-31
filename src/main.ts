import { config } from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import session from 'express-session';
import passport from 'passport';
import connectPgSimple from 'connect-pg-simple';
config();
async function bootstrap() {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    throw new Error('SESSION_SECRET is not defined in environment variables');
  }
  const isProduction = process.env.NODE_ENV === 'production';
  const app = await NestFactory.create(AppModule);
  // Without this, DTO decorators do nothing. whitelist drops fields that are not in the DTO.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const pgSession = connectPgSimple(session);
  // app.useGlobalGuards(new AdminGuard());
  app.use(
    session({
      store: new pgSession({
        createTableIfMissing: true,
      }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      // When hosted, HTTPS usually ends at a proxy. Secure cookies need this to work behind one.
      proxy: isProduction,
      cookie: {
        httpOnly: true,
        secure: isProduction,
        maxAge: 1000 * 60 * 60 * 24 * 7,
      },
    }),
  );
  app.use(passport.initialize());
  app.use(passport.session());
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:4200',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
