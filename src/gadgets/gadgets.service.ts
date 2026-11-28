import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { SlugService } from '../shared/slug/slug.service';
import { GadgetEntity } from './gadget.entity';
import { CreateGadgetDto } from './dto/create-gadget.dto';
import { UpdateGadgetDto } from './dto/update-gadget.dto';

@Injectable()
export class GadgetsService implements OnModuleInit {
  private readonly logger = new Logger(GadgetsService.name);
  private readonly gadgets: GadgetEntity[] = [];
  private seq = 0;

  constructor(private readonly slugService: SlugService) {}

  onModuleInit(): void {
    this.create({ title: 'Ноутбук Pro 16', price: 45000, cpu: 'Intel Core i7', warrantyMonths: 24, ramGb: 16 });
    this.create({ title: 'Смартфон X 128GB', price: 18500, cpu: 'Snapdragon 8 Gen 3', warrantyMonths: 12, ramGb: 8 });
    this.logger.log('Ініціалізація модуля завершена. Завантажено початкові тестові дані.');
  }

  create(dto: CreateGadgetDto): GadgetEntity {
    const gadget: GadgetEntity = {
      id: `gadget-${++this.seq}`,
      title: dto.title.trim(),
      price: dto.price,
      cpu: dto.cpu,
      warrantyMonths: dto.warrantyMonths,
      ramGb: dto.ramGb,
      slug: this.slugService.generateSlug(dto.title),
    };
    this.gadgets.push(gadget);
    return gadget;
  }

  findAll(limit?: number): GadgetEntity[] {
    return limit ? this.gadgets.slice(0, limit) : this.gadgets;
  }

  findOne(id: string): GadgetEntity {
    const gadget = this.gadgets.find((g) => g.id === id);
    if (!gadget) throw new NotFoundException(`Товар ${id} не знайдено`);
    return gadget;
  }

  update(id: string, dto: UpdateGadgetDto): GadgetEntity {
    const gadget = this.findOne(id);
    Object.assign(gadget, dto);
    if (dto.title) gadget.slug = this.slugService.generateSlug(dto.title);
    return gadget;
  }
}