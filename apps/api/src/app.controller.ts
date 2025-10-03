import { Controller, Get } from "@nestjs/common";
import type { Product } from "@formosa/types";

@Controller()
export class AppController {
  @Get("/product")
  getProduct(): Product {
    return { id: "demo", name: "FORMOSA Cream" };
  }
}
