import { Employ } from "@/domain/enterprise/entities/employ";
import type { EmployRepository } from "../repositories/employ-repository";

interface RegisterEmployUseCaseRequest {
  name: string;
  email: string;
  password: string;
}
interface RegisterEmployUseCaseResponse {
  employ: Employ;
}
export class RegisterEmployUseCase {
  constructor(private employRepository: EmployRepository) {}
  async execute({
    name,
    email,
    password,
  }: RegisterEmployUseCaseRequest): Promise<RegisterEmployUseCaseResponse> {
    const employId = Employ.create({
      name,
      email,
      password,
    });
    const employ = await this.employRepository.create(employId);
    return {
      employ,
    };
  }
}
