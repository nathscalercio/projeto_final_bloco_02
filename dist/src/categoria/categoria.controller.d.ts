import { CategoriaService } from './categoria.service';
import { Categoria } from './entities/categoria.entity';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    findAll(): Promise<Categoria[]>;
    findById(id: number): Promise<Categoria>;
    findByDescricao(descricao: string): Promise<Categoria[]>;
    create(categoria: Categoria): Promise<Categoria>;
    update(categoria: Categoria): Promise<Categoria>;
    delete(id: number): Promise<void>;
}
