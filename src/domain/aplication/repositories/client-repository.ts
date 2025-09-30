import type { Client } from "@/domain/enterprise/entities/client";

export interface ClientRepository {
  create(client: Client): Promise<Client>;
}
