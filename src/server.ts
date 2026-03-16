import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors()); 
app.use(express.json()); 

const cursosDisponiveis = [
    { id: 1, nome: 'Desenvolvimento Front-end com Vue.js' },
    { id: 2, nome: 'Back-end Avançado com Node.js' },
    { id: 3, nome: 'UX/UI Design para Aplicações Web' },
    { id: 4, nome: 'Machine Learning Básico' }
];

interface DadosMatricula {
    nomeCompleto: string;
    email: string;
    cursoId: number;
}

app.get('/cursos', (req: Request, res: Response) => {
    res.status(200).json(cursosDisponiveis);
});

app.post('/matricula', (req: Request, res: Response): any => {
    const dados: DadosMatricula = req.body;

    if (!dados.nomeCompleto || !dados.email || !dados.cursoId) {
        return res.status(400).json({ 
            erro: 'Dados incompletos. Por favor, preencha nome, e-mail e selecione um curso.' 
        });
    }

    if (!dados.email.includes('@')) {
        return res.status(400).json({ 
            erro: 'Formato de e-mail inválido.' 
        });
    }

    return res.status(201).json({ 
        mensagem: 'Matrícula realizada com sucesso!',
        aluno: dados
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando perfeitamente na porta ${PORT} 🚀`);
});