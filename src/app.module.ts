import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EdgesModule } from './commands/edges/edges.module';
import { EdgesModule } from './edges/edges.module';
import { CommandsModule } from './commands/commands.module';
import { TelemetryModule } from './telemetry/telemetry.module';
import { ConfigsModule } from './configs/configs.module';
import { AlertsModule } from './alerts/alerts.module';

@Module({
  imports: [EdgesModule, CommandsModule, TelemetryModule, ConfigsModule, AlertsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
