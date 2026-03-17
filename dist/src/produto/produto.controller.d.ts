import { ProdutoService } from './produto.service';
import { Produto } from './entities/produto.entity';
export declare class ProdutoController {
    private readonly produtoService;
    constructor(produtoService: ProdutoService);
    findAll(): Promise<Produto[]>;
    findById(id: number): Promise<Produto>;
    findByNome(nome: string): Promise<Produto[]>;
    create(produto: Produto): Promise<Produto>;
    update(produto: Produto): Promise<Produto>;
    delete(id: number): Promise<void>;
}
