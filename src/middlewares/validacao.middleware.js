// texto obrigatorio: precisa ser string e nao pode ser so espaco
const textoValido = (valor) => typeof valor === 'string' && valor.trim() !== '';

// id ou quantidade: inteiro maior que zero
const inteiroPositivo = (valor) => Number.isInteger(valor) && valor > 0;

export function validarStudio(req, res, next) {
    const { nome, bairro } = req.body;
    const erros = [];
    if (!textoValido(nome)) erros.push('nome é obrigatório');
    if (!textoValido(bairro)) erros.push('bairro é obrigatório');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function validarAula(req, res, next) {
    const { titulo, data, vagas, studioId } = req.body;
    const erros = [];
    if (!textoValido(titulo)) erros.push('titulo é obrigatório');
    if (!textoValido(data) || !/^\d{4}-\d{2}-\d{2}$/.test(data)) erros.push('data deve ser AAAA-MM-DD');
    if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro maior que zero');
    if (!inteiroPositivo(studioId)) erros.push('studioId deve ser um inteiro válido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

// bonus
export function validarAluno(req, res, next) {
    const { nome, email } = req.body;
    const erros = [];
    if (!textoValido(nome)) erros.push('nome é obrigatório');
    if (!textoValido(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push('email inválido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function validarMatricula(req, res, next) {
    const { alunoId, aulaId } = req.body;
    const erros = [];
    if (!inteiroPositivo(alunoId)) erros.push('alunoId deve ser um inteiro válido');
    if (!inteiroPositivo(aulaId)) erros.push('aulaId deve ser um inteiro válido');
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}
