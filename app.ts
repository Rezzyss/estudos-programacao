import fs from 'fs';
import {Client} from "pg";
import {readFileSync} from 'fs'
import express from 'express';
import {Request, Response} from 'express'

const HOST = "localhost";
const USERNAME = "postgres";
const PASSWORD = "testes_renata";
const PORT = 5432;
const DB_NAME = "chat_db"; 

const client = new Client ({
    
    host: HOST,
    port: PORT,
    user: USERNAME,
    password: PASSWORD,
    database: DB_NAME
}); 

await client.connect(); 



client.query ("create table if not exists migrations (id int4 primary key, nome text);");

const arquivos = fs.readdirSync('migrations')



console.log (arquivos)

const primeiroArquivo = arquivos [0]

console.log(primeiroArquivo)

const caminhoPrimeiroArquivo = `migrations/${primeiroArquivo}`

const comando = readFileSync(caminhoPrimeiroArquivo, {
    encoding: 'utf-8'
})

console.log(comando) 



console.log("passou por aqui")

console.log(arquivos.length)



for (let ap=0; ap < arquivos.length; ap++) {

    const arquivo = arquivos[ap]

    console.log(arquivo)



    const migrationsSalvas = await client.query
    (`Select nome from migrations WHERE nome = $1`, [arquivo]); 

    console.log(migrationsSalvas)
    console.log(comando)

    if(migrationsSalvas.rowCount<=0){


        console.log (arquivos)

        const arquivo = arquivos [ap]

        console.log(arquivo)

        const caminhoArquivo = `migrations/${arquivo}`

        const comando = readFileSync(caminhoArquivo, {
        encoding: 'utf-8'
        })

        console.log(comando)


        await client.query (comando) 


        const nome = arquivo

        const id = arquivo.split("_") [0]

        console.log (id,nome)

        await client.query (`insert into "migrations" (id,nome) values ($1,$2);`,[id,nome]);

        

    }

}

async function criarSetor (nome:string){

     const setores = await client.query
    (`Select id from "Setores"`);

    const id = setores.rowCount +1

     await client.query (`insert into "Setores" (id,nome) values ($1,$2);`,[id,nome]);

     console.log("ok")

}


 await criarSetor ("TI")


const server = express ()

server.post ('/setor',  (request:Request, response:Response) => {
    console.log ("Essa é a rota POST/setor")

    response.send ("Hello world")

})

server.listen(3007, () =>{
    console.log ("Servidor rodando")
})




await client.end()


