import { Categoria } from '../../categoria/entities/categoria.entity';
export declare class Produto {
    id: number;
    nome: string;
    preco: number;
    quantidade: number;
    categoria: Categoria;
}
