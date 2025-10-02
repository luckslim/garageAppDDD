import type { CheckIn } from "@/domain/enterprise/entities/check-in";

export interface CheckInRepository {
  create(checkIn: CheckIn): Promise<CheckIn>;
}
