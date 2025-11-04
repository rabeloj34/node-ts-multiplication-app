
import fs from 'fs';

export interface ISaveFileUseCase {
    execute: (options: ISaveFileOptions) => boolean;
}

export interface ISaveFileOptions {
    fileContent: string;
    destination?: string;
    fileName?: string;
}

export class SaveFileUseCase implements ISaveFileUseCase {

    constructor(
        /**
         *  repository o dependencias si es necesario
         * */
    ) { }

    execute({ fileContent, destination = 'outputs', fileName = 'table' }: ISaveFileOptions): boolean {

        try {
            fs.mkdirSync(destination, { recursive: true });
            fs.writeFileSync(`${destination}/${fileName}.txt`, fileContent);
            return true;
        } catch (error) {
            console.log('Error al guardar el archivo');
            return false;
        }
    }
}