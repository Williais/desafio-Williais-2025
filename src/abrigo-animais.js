class AbrigoAnimais {

  constructor() {

    this.animais = {
      rex: { nomeOriginal: 'Rex', tipo: 'cao', brinquedos: ['RATO', 'BOLA']},
      mimi: { nomeOriginal: 'Mimi', tipo: 'gato', brinquedos: ['BOLA', 'LASER']},
      fofo: { nomeOriginal: 'Fofo', tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER']},
      zero: { nomeOriginal: 'Zero', tipo: 'gato', brinquedos: ['RATO', 'BOLA']},
      bola: { nomeOriginal: 'Bola', tipo: 'cao', brinquedos: ['CAIXA', 'NOVELO']},
      bebe: { nomeOriginal: 'Bebe', tipo: 'cao', brinquedos: ['LASER', 'RATO', 'BOLA']},
      loco: { nomeOriginal: 'Loco', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'], regraEspecial: 'semOrdemDeCompanhia'},
    }

    this.brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'])

    this.brinquedosDeGato = new Set()

    for ( const animal of Object.values(this.animais)){

      if (animal.tipo === 'gato') {

        for (const brinquedo of animal.brinquedos){

          this.brinquedosDeGato.add(brinquedo)
        }
      }
    }
  }

  verificaOrdemBrinquedos(brinquedosDaPessoa, brinquedosDoAnimal){

    let ultimoIndiceEncontrado = -1

    for (const brinquedoAnimal of brinquedosDoAnimal) {

      const indiceAtual = brinquedosDaPessoa.indexOf(brinquedoAnimal, ultimoIndiceEncontrado + 1)

      if (indiceAtual === -1){
        return false
      }

      ultimoIndiceEncontrado = indiceAtual
    }

    return true
  }

  verificaPresencaBrinquedos(brinquedosDaPessoa, brinquedosDoAnimal){

    return brinquedosDoAnimal.every(brinquedo => brinquedosDaPessoa.includes(brinquedo))

  }

  podeAdotar(brinquedosDaPessoa, animal, estadoAdocao) {
    
    // Regra: loco jabitu
    if ( animal.regraEspecial === 'semOrdemDeCompanhia'){

      const temCompanhia = estadoAdocao.totalAdotados > 0
      const temBrinquedos = this.verificaPresencaBrinquedos(brinquedosDaPessoa, animal.brinquedos)

      return temCompanhia && temBrinquedos
    }

    // REGRA: ordem dos briquedos
    return this.verificaOrdemBrinquedos(brinquedosDaPessoa, animal.brinquedos)

  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    const toyPessoa01 = brinquedosPessoa1.split(',').map(i => i.trim()).filter(Boolean)
    const toyPessoa02 = brinquedosPessoa2.split(',').map(i => i.trim()).filter(Boolean)
    const animaisConsiderados = ordemAnimais.split(',').map(i => i.trim())

    const animaisNomesConsiderados = new Set()

    for (const nomeAnimal of animaisConsiderados) {
      const nomeNormalizado = nomeAnimal.toLowerCase()

      if (!this.animais[nomeNormalizado] || animaisNomesConsiderados.has(nomeNormalizado)) {
        return { erro: 'Animal inválido' }
      }

      animaisNomesConsiderados.add(nomeNormalizado)
    }

    const validaListaDeBrinquedos = (brinquedos) => {
    const brinquedosVistos = new Set();
    for (const brinquedo of brinquedos) {
      if (!this.brinquedosValidos.has(brinquedo) || brinquedosVistos.has(brinquedo)) {
        return true; 
      }
      brinquedosVistos.add(brinquedo);
    }
    return false;
  };

    if (validaListaDeBrinquedos(toyPessoa01) || validaListaDeBrinquedos(toyPessoa02)) {
      return { erro: 'Brinquedo inválido' };
    }

    const resultadoFinal = []
    let adocaoPessoa01 = 0
    let adocaoPessoa02 = 0

    for (const nomeAnimal of animaisConsiderados) {

      const animal = this.animais[nomeAnimal.toLowerCase()]
      let donoFinal = 'abrigo'

      const estadoAdocao = {
        totalAdotados: adocaoPessoa01 + adocaoPessoa02
      }

      const permissaoPessoa01 = this.podeAdotar(toyPessoa01, animal, estadoAdocao)
      const permissaoPessoa02 = this.podeAdotar(toyPessoa02, animal, estadoAdocao)

      
      if (permissaoPessoa01 && permissaoPessoa02) {
        donoFinal = 'abrigo'
      } else if (permissaoPessoa01 && adocaoPessoa01 < 3) {
        donoFinal = 'pessoa 1'
        adocaoPessoa01++

      } else if (permissaoPessoa02 && adocaoPessoa02 < 3){
        donoFinal = 'pessoa 2'
        adocaoPessoa02++

      }

      resultadoFinal.push(`${animal.nomeOriginal} - ${donoFinal}`)

    }

    return { lista: resultadoFinal.sort() }
  }
  
}

export { AbrigoAnimais as AbrigoAnimais };
