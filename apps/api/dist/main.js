import { NestFactory } from '@nestjs/core';
import { toNodeHandler } from 'better-auth/node';
import { createAuth } from '@rationes/auth';
import { AppModule } from './app.module.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        bodyParser: false,
    });
    const auth = createAuth([]);
    app
        .getHttpAdapter()
        .getInstance()
        .all('/api/auth/*splat', toNodeHandler(auth));
    app.useBodyParser('json');
    await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
//# sourceMappingURL=main.js.map