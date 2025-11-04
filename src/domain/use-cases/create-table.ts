
export interface ICreateTableUseCase {
    execute: (options: ICreateTableOptions) => string;
}

export interface ICreateTableOptions {
    base: number;
    limit: number;
}

export class CreateTableUseCase  implements ICreateTableUseCase {

    constructor(
        /**
         * Inyectar dependencias si es necesario
         */
    ){}

    execute(options: ICreateTableOptions){
        const { base, limit } = options;        
        let outputMessage = '';
        for (let i = 1; i <= limit; i++) {
            outputMessage += `${base} x ${i} = ${base * i}\n`;
        }
        return outputMessage;
    }
}
