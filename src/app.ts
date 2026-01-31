import { yarg } from "./config/plugins/args.plugin";
import { ServerApp } from "./config/presentation/server-app";




(async() =>{
       await main();
})()

async function main() {
        const {b:base, l:limit, s:showTable, n:fileName, d:fileDestination } = yarg //simplemente renombramos las variables
        ServerApp.run({base, limit, showTable, fileName, fileDestination});
}