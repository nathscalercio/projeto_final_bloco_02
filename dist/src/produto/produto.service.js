"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProdutoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const produto_entity_1 = require("./entities/produto.entity");
let ProdutoService = class ProdutoService {
    produtoRepository;
    constructor(produtoRepository) {
        this.produtoRepository = produtoRepository;
    }
    async findAll() {
        return await this.produtoRepository.find({
            relations: {
                categoria: true,
            },
        });
    }
    async findById(id) {
        const produto = await this.produtoRepository.findOne({
            where: { id },
            relations: {
                categoria: true,
            },
        });
        if (!produto) {
            throw new common_1.HttpException('Produto não encontrado!', common_1.HttpStatus.NOT_FOUND);
        }
        return produto;
    }
    async findByNome(nome) {
        return await this.produtoRepository.find({
            where: {
                nome: (0, typeorm_2.ILike)(`%${nome}%`),
            },
            relations: {
                categoria: true,
            },
        });
    }
    async create(produto) {
        return await this.produtoRepository.save(produto);
    }
    async update(produto) {
        await this.findById(produto.id);
        return await this.produtoRepository.save(produto);
    }
    async delete(id) {
        const produto = await this.findById(id);
        await this.produtoRepository.delete(produto.id);
    }
};
exports.ProdutoService = ProdutoService;
exports.ProdutoService = ProdutoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(produto_entity_1.Produto)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProdutoService);
//# sourceMappingURL=produto.service.js.map