import { CreateTableUseCase } from "../domain/use-cases/create-table";
import { SaveFileUseCase } from "../domain/use-cases/save-file";

interface RunOptions{
    base: number;
    destination: string;
    limit: number;
    name: string;
    showTable: boolean;

}

export class ServerApp {

    // static run({base, limit, showTable}: RunOptions){
    //     console.log('Server running ...');
    //     const table = new CreateTableUseCase().execute({base, limit});
    //     if(showTable){
    //         console.log(table);
    //     }
    // }

    // Otra forma de definir el método estático

    static run (options: RunOptions) {
        console.log('Server running ...');
        const table = new CreateTableUseCase().execute({base: options.base, limit: options.limit});
        const wasSaved = new SaveFileUseCase().execute({fileContent: table, destination: options.destination, fileName: options.name});


        if(options.showTable){
            console.log(table);
        }

        ( wasSaved)
        ? console.log('File saved successfully')
        : console.log('Error saving file');
    }
}