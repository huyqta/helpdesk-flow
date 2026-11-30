from pathlib import Path

path = Path('src/main.ts')
code = path.read_text()
appearance = "@Body('title') title: string"
if code.count(appearance) != 1:
    raise SystemExit('Cần src/main.ts nguyên bản từ HD-005')
code = (
    "import { IsString, Length } from 'class-validator';\n"
    "import { ValidationPipe } from '@nestjs/common';\n"
    "import { ApiProperty, DocumentBuilder, SwaggerModule } from '@nestjs/swagger';\n"
    + code
)
code = code.replace('@Injectable()', '''class CreateTicketDto {
  // Decorator mô tả dữ liệu ở runtime để Swagger và ValidationPipe cùng đọc.
  @ApiProperty({ minLength: 3, maxLength: 120 })
  @IsString()
  @Length(3, 120)
  title!: string;
}

@Injectable()''')
code = code.replace(appearance, '@Body() input: CreateTicketDto')
code = code.replace('this.tickets.create(title)', 'this.tickets.create(input.title)')
code = code.replace('  // Cloud Run', '''  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  if (process.env.ENABLE_DOCS === '1') {
    const config = new DocumentBuilder().setTitle('HelpDesk Flow').build();
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
  }
  // Cloud Run''')
path.write_text(code)
