
import { yarg } from "./config/plugins/yargs.plugin";
import { ServerApp } from "./presentation/server-app";

(async() => {
   await main();
})();

async function main(){
    //console.log( yarg);
    const { b:base, d:destination, l:limit, n:name, s:showTable } = yarg;
    ServerApp.run({base, destination, limit, name, showTable});
    
}