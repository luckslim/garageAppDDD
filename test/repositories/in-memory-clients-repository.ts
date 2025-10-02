import type { ClientRepository } from "@/domain/aplication/repositories/client-repository";
import type { Client } from "@/domain/enterprise/entities/client";

export class InMemoryClientRepository implements ClientRepository {
  public items: Client[] = [];
  async findByEmail(email: string) {
    const client = this.items.find((item) => item.email === email);
    if (!client) {
      return null;
    }
    return client;
  }
  async create(client: Client) {
    this.items.push(client);
    return client;
  }
}
