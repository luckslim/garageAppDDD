import type { CheckInRepository } from "@/domain/aplication/repositories/check-in-repository";
import type { CheckIn } from "@/domain/enterprise/entities/check-in";

export class InMemoryCheckInRepository implements CheckInRepository {
  public items: CheckIn[] = [];
  async create(checkIn: CheckIn) {
    this.items.push(checkIn);
    return checkIn;
  }
}
