import type { ContentPost } from "../types";

// Notícias e análises de acontecimentos. Cada post indica no corpo a data dos fatos.
export const posts: ContentPost[] = [
  {
    key: "rsa-nsa-pos-quantica",
    cover: "rsa-nsa-pos-quantica",
    tags: ["security", "ai"],
    daysAgo: 0,
    pt: {
      slug: "rsa-nsa-criptografia-pos-quantica-o-que-se-sabe",
      title: "A NSA, o RSA e a pressa pós-quântica: o que se sabe e o que é boato",
      excerpt:
        "A NSA pediu ação imediata para migrar para a criptografia pós-quântica, citando descobertas de IA que não detalhou. O que é o RSA, o que muda nos prazos, quem é afetado e por que as teorias de que tudo já foi quebrado não têm evidência.",
      body: `Na quarta-feira, 2 de dezembro, a NSA publicou um alerta com um título que não deixa margem para interpretação: ações imediatas rumo à criptografia pós-quântica. O documento pede que donos, operadores e fornecedores de sistemas de segurança nacional dos Estados Unidos acelerem "imediatamente" a troca da criptografia que protege praticamente tudo o que fazemos na internet. No mesmo dia, a própria NSA, a CISA e o Escritório do Diretor Nacional de Cibersegurança assinaram outra nota para dizer que os avanços recentes "não representam uma ameaça imediata e generalizada". Pedir pressa e pedir calma ao mesmo tempo é uma combinação estranha, e foi nesse espaço entre as duas mensagens que nasceu a pergunta que dominou a semana: e se o RSA já tiver caído e ninguém quiser admitir?

Este texto tenta separar as coisas. Primeiro, o que é o RSA e por que ele está na mira. Depois, o que é a criptografia pós-quântica, o que de fato aconteceu nos últimos dias, o que muda nos prazos e quem é afetado. No fim, as teorias que circularam, do "RSA já foi quebrado" ao "FBI e CIA estão todos hackeados", com o que há de evidência (ou a falta dela) para cada uma.

## RSA em cinco minutos

O RSA nasceu em 1977, criado por Ron Rivest, Adi Shamir e Leonard Adleman, e é um dos pilares da chamada criptografia de chave pública. A ideia é que cada pessoa tem duas chaves: uma pública, que pode ser distribuída para o mundo, e uma privada, que nunca sai de casa. O que uma cifra, só a outra decifra. É isso que permite que o seu navegador converse com o banco sem que vocês tenham combinado uma senha antes, e que um sistema operacional confie numa atualização assinada pelo fabricante.

A segurança do RSA se apoia num problema matemático simples de enunciar e muito difícil de resolver: fatorar números grandes. Multiplicar dois primos é fácil. Com 61 e 53, qualquer calculadora chega a 3.233 num instante. O caminho inverso, descobrir quais primos geraram 3.233, já exige tentativa e erro. Agora troque esses números por primos com centenas de dígitos. A chave RSA de 2048 bits, padrão de hoje, é um número com cerca de 617 dígitos decimais. Com os computadores clássicos e os melhores algoritmos conhecidos, fatorá-lo levaria um tempo muito maior do que a idade do universo.

Ao lado do RSA vive a criptografia de curvas elípticas (ECC), que faz o mesmo papel com chaves menores e se apoia num problema parecido, o logaritmo discreto. Curvas como P-256 e X25519 estão no HTTPS, no WhatsApp, no SSH e nas carteiras de Bitcoin. Para efeitos desta conversa, RSA e ECC estão no mesmo barco.

## O problema quântico

Em 1994, o matemático Peter Shor mostrou que um computador quântico suficientemente grande resolveria a fatoração e o logaritmo discreto em tempo viável. Não é uma questão de força bruta mais rápida: o algoritmo de Shor explora propriedades da física quântica para encontrar a estrutura escondida no problema. Se essa máquina existir, RSA e ECC deixam de proteger qualquer coisa.

Durante décadas, isso foi teoria. O que mudou recentemente é a conta de quantos qubits seriam necessários:

- **2019:** Craig Gidney, do Google Quantum AI, estimava cerca de 20 milhões de qubits físicos para quebrar uma chave RSA-2048 em umas oito horas.
- **Maio de 2025:** o mesmo Gidney baixou a estimativa para menos de 1 milhão de qubits, rodando em menos de uma semana. A melhoria veio de algoritmos e arquitetura, não de hardware.
- **Fevereiro de 2026:** a startup australiana Iceberg Quantum publicou uma estimativa abaixo de 100 mil qubits, ainda baseada em simulação.
- **Março de 2026:** um artigo do Google com Dan Boneh (Stanford) e Justin Drake (Ethereum Foundation) estimou menos de 500 mil qubits para quebrar curvas elípticas de 256 bits, em minutos. O Google fixou 2029 como meta interna para concluir a sua migração.

Os maiores computadores quânticos de hoje ainda estão longe disso, com qubits ruidosos na casa dos milhares, no máximo. Mas o alvo está descendo mais rápido do que a montanha está subindo. O dia em que uma máquina dessas ficar pronta ganhou até apelido: Q-Day.

Nem toda criptografia sofre da mesma forma. Algoritmos simétricos, como o AES, e funções de hash, como SHA-256 e SHA-3, são afetados por outro algoritmo quântico, o de Grover, que na prática "corta pela metade" a força da chave. AES-256 continua muito seguro. O problema é concentrado na criptografia de chave pública: troca de chaves e assinaturas digitais.

## Colha agora, decifre depois

Se o Q-Day ainda está longe, por que a pressa? Por causa de uma estratégia com nome próprio: *harvest now, decrypt later*. Um adversário com recursos pode gravar hoje tráfego cifrado, como e-mails diplomáticos, comunicações militares, segredos industriais e dados de saúde, e guardar tudo até ter uma máquina capaz de abrir. A NSA escreveu isso com todas as letras no alerta desta semana: "Adversários já estão coletando informação cifrada para decifrá-la quando as capacidades estiverem disponíveis."

Isso inverte a lógica do prazo. A pergunta não é "quando o computador quântico chega?", e sim "por quanto tempo esse dado precisa continuar secreto?". Se a resposta é 15 anos e a migração leva 10, o atraso já começou. Para assinaturas digitais a lógica é outra (uma assinatura forjada só serve depois do Q-Day), mas firmware, certificados raiz e hardware embarcado ficam em uso por décadas, e trocá-los demora.

## O que é a criptografia pós-quântica

Criptografia pós-quântica (PQC, na sigla em inglês) não usa computadores quânticos. São algoritmos clássicos, que rodam no seu notebook e no seu celular, mas baseados em problemas matemáticos para os quais não se conhece atalho quântico. Depois de um concurso público aberto em 2016, o NIST, o instituto de padrões dos EUA, publicou os primeiros padrões em agosto de 2024:

- **ML-KEM (FIPS 203)**, antes chamado Kyber: troca de chaves, o pedaço que protege a confidencialidade de uma conexão. Substitui o papel do RSA e do Diffie-Hellman com curvas.
- **ML-DSA (FIPS 204)**, antes Dilithium: assinaturas digitais, para certificados, código e documentos.
- **SLH-DSA (FIPS 205)**, antes SPHINCS+: assinaturas baseadas apenas em funções de hash, mais lentas e maiores, mas com uma base matemática muito conservadora.

Em 2025, o NIST escolheu ainda o HQC, baseado em códigos corretores de erro, como reserva para o ML-KEM, justamente para não depender de uma única família matemática.

ML-KEM e ML-DSA são baseados em reticulados (*lattices*). Uma forma intuitiva de pensar: imagine uma grade de pontos em centenas de dimensões, e alguém lhe dá um ponto que está perto de um ponto da grade, mas deslocado por um pouco de ruído. Achar o ponto original é fácil em duas dimensões e absurdamente difícil em centenas. A chave secreta é saber o atalho.

Na prática, a migração já começou faz tempo, sem alarde. Chrome, Firefox e a Cloudflare usam troca de chaves híbrida (X25519 combinado com ML-KEM) por padrão. O OpenSSH 10 adotou um esquema híbrido pós-quântico como padrão. O iMessage, da Apple, e o Signal também já trocaram os seus protocolos. A abordagem híbrida combina o algoritmo clássico e o pós-quântico: se um dos dois falhar, o outro ainda protege.

## A cronologia dos prazos (e o que realmente foi adiantado)

Uma parte da confusão vem de misturar prazos diferentes. Vale pôr em ordem:

- **2022:** a NSA publica a CNSA 2.0, o conjunto de algoritmos para sistemas de segurança nacional, já com ML-KEM-1024 e ML-DSA-87. Fixa que aquisições novas para esses sistemas devem ser compatíveis a partir de **1º de janeiro de 2027** e mira a transição completa até **2035**. No mesmo ano, o memorando presidencial NSM-10 estabelece 2035 como meta para todo o governo federal.
- **2024:** o NIST publica os padrões e, num rascunho de diretriz (IR 8547), propõe considerar RSA e ECC obsoletos depois de 2030 e proibidos depois de 2035.
- **Junho de 2026:** a ordem executiva 14412 ("Securing the Nation Against Advanced Cryptographic Attacks") puxa o prazo federal de 2035 para **31 de dezembro de 2030** na troca de chaves e **31 de dezembro de 2031** nas assinaturas, para sistemas de alto valor e alto impacto. Empresas que vendem ao governo entram por uma regra de compras com data em 2030.
- **2 de dezembro de 2026:** a NSA pede ação "imediata" nos sistemas de segurança nacional, a 30 dias da data de 2027 que já estava marcada desde 2022.
- **3 de dezembro de 2026:** a Cloudflare antecipa a sua meta interna de 2029 para 2027.

Ou seja, a ideia de que "era para ser em 2030 e foi adiantado" é meio verdadeira. O grande adiantamento, de 2035 para 2030, aconteceu em junho, numa ordem executiva assinada com pouco drama. O alerta desta semana não troca datas no papel: muda o tom, de "planejem" para "comecem já", e é isso que deixou muita gente desconfiada.

## O que aconteceu nas últimas semanas

A sequência dos fatos é importante, porque foi ela que alimentou as teorias.

**25 de novembro.** O cientista da computação Scott Aaronson escreve que laboratórios de IA podem estar "sentados em cima de uma ou mais bombas". Era uma opinião, não um relato, mas foi muito citada.

**28 e 29 de novembro.** Um post no X afirma que "um grande laboratório de IA quebrou o RSA-2048". Não nomeia o laboratório nem mostra evidência. Elon Musk responde que tinha "ouvido isso de algumas pessoas", também sem detalhes. O boato se espalha.

**30 de novembro.** A Anthropic publica quatro artigos de criptografia, com resultados obtidos com modelos Claude ainda não lançados. O principal descreve um novo algoritmo quântico contra os problemas de reticulados que sustentam o ML-KEM e o ML-DSA. Detalhe crucial: o ataque não é contra o RSA, e sim contra os próprios algoritmos pós-quânticos. Mais crucial ainda: ele é o que os criptógrafos chamam de "galáctico". Só supera os ataques existentes em tamanhos de chave muito maiores do que os usados nos padrões. Num dos passos, para os parâmetros reais, o algoritmo precisaria preparar cerca de 2^840 cópias de um estado quântico, num universo observável que tem algo como 2^266 átomos. A Anthropic disse que os resultados "não têm consequências práticas para os sistemas de segurança atuais", mas admitiu estar "um pouco menos confiante" na matemática dos reticulados estruturados no longo prazo.

**1º de dezembro.** O NCSC, a agência de cibersegurança do Reino Unido, afirma que a pesquisa não representa ameaça ao ML-KEM e ao ML-DSA e que a sua orientação não muda: sistemas de alta prioridade migrados até 2031.

**2 de dezembro.** Vem o alerta da NSA. Ele cita "descobertas feitas com IA de fronteira" que empresas revelaram ao governo, sem dizer quais. Pede inventário de onde se usa criptografia de chave pública, modernização da infraestrutura de chaves, migração de serviços TLS para TLS 1.3 com perfis aprovados, triagem de equipamentos que não podem ser atualizados e, para o que não puder ser corrigido de imediato, isolamento e monitoramento. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle assinam uma nota conjunta apoiando a orientação. Deputados do comitê de Segurança Interna da Câmara pedem uma reunião confidencial.

**3 de dezembro.** O mercado de cripto sente: segundo a VentureBeat, cerca de 580 milhões de dólares em posições alavancadas foram liquidados, e a CBS registrou o Bitcoin na mínima de dois anos, perto de 51 mil dólares. O CEO da Cloudflare, Matthew Prince, diz que a empresa recebeu um briefing confidencial e resume: "Não ignorem isso. Não subestimem." Horas depois, Rob Joyce, ex-diretor de cibersegurança da NSA, publica no LinkedIn a frase que dá título a este debate: "Não há quebra do RSA." E completa: "É um chamado estratégico às armas. Não é uma emergência tática."

## O que é afetado

Se você trabalha com tecnologia, provavelmente toca em quase tudo isto:

- **HTTPS e TLS:** a troca de chaves de cada conexão. É o alvo número um de *harvest now, decrypt later*. Segundo dados da Censys citados pela imprensa, cerca de 80% dos serviços TLS expostos na internet ainda não oferecem troca de chaves pós-quântica.
- **VPNs e SSH:** túneis corporativos e acesso a servidores, muitas vezes com equipamentos antigos.
- **Certificados e PKI:** autoridades certificadoras, certificados raiz com validade de décadas, cadeias de confiança inteiras.
- **Assinatura de código e firmware:** atualizações de sistema, *secure boot*, raízes de confiança em hardware. É aqui que a NSA insiste mais, porque um dispositivo comprado hoje pode ficar em campo por 20 anos.
- **Criptomoedas:** Bitcoin e Ethereum usam assinaturas com curvas elípticas. Endereços que já expuseram a chave pública ficam vulneráveis no Q-Day, e trocar o esquema de assinatura de uma blockchain exige consenso de toda a rede.
- **E-mail cifrado, cartões inteligentes, documentos de identidade e IoT:** tudo o que tem chave pública embutida e vida útil longa.

O que **não** está em risco imediato: AES-256, SHA-2 e SHA-3. E os próprios ML-KEM e ML-DSA continuam de pé, segundo a Anthropic, o NCSC e o grupo de revisão independente que analisou os artigos.

## As teorias que estão circulando

Aqui entra a parte que mais gente está lendo, e que mais precisa de cuidado. A regra que usei: o que tem fonte oficial ou técnica é fato; o resto é especulação, mesmo quando vem de gente conhecida.

### "O RSA-2048 já foi quebrado"

**O que se diz:** que algum laboratório de IA, ou alguma agência, já fatorou uma chave RSA-2048 e que o alerta da NSA é a forma educada de admitir isso.

**O que há de evidência:** nenhuma pública. O boato começou num post sem nome nem dados e ganhou força com a resposta de Musk, que também não mostrou nada. Não existe chave fatorada, algoritmo novo ou artigo descrevendo o feito. A agência alemã BSI classificou as alegações como "não fundamentadas", segundo a Reuters. Rob Joyce negou de forma direta. E Ciaran Martin, primeiro CEO do NCSC britânico, levantou um argumento difícil de ignorar: se o RSA estivesse secretamente quebrado, os mercados financeiros, que dependem dele para tudo, teriam reagido de forma muito mais violenta do que uma queda de cripto.

**Veredito:** especulação sem evidência.

### "Não é o RSA, são as curvas de 256 bits"

**O que se diz:** o criptógrafo Filippo Valsorda notou um detalhe no checklist da NSA: o pedido de levantamento menciona "curvas elípticas diferentes de P-384 ou P-521" e não coloca o RSA na lista de remoção emergencial. A leitura dele é que a descoberta revelada pelas empresas de IA afetaria curvas de 256 bits, como a P-256.

**O que há de evidência:** é uma inferência a partir da redação de um documento, feita por alguém que entende muito do assunto. Não é uma confirmação. Ninguém publicou ataque contra a P-256, e o próprio Joyce disse que a criptografia de curvas elípticas "continua sólida", desde que se usem tamanhos modernos.

**Veredito:** a teoria mais técnica e plausível da semana, mas ainda especulação.

### "A NSA sempre soube mais do que diz"

**O que se diz:** que a agência tem capacidades que o resto do mundo desconhece e que os alertas públicos são apenas a ponta do iceberg.

**O que há de evidência:** aqui o histórico pesa. Em 2013, os documentos vazados por Edward Snowden indicaram que a NSA tinha influenciado o padrão Dual_EC_DRBG, um gerador de números aleatórios que acabou retirado pelo NIST por suspeita de porta dos fundos. Em 2015, a agência surpreendeu a comunidade ao desaconselhar a migração para curvas elípticas que ela mesma recomendava, para "esperar" os algoritmos pós-quânticos. Na época, os criptógrafos Neal Koblitz e Alfred Menezes escreveram um artigo inteiro listando hipóteses para a mudança, sem conclusão. Ou seja, desconfiar da NSA tem precedente. Mas precedente não é prova de que exista uma quebra hoje.

**Veredito:** desconfiança justificada pelo passado, sem evidência sobre o presente.

### "FBI, CIA e o governo inteiro já foram hackeados"

**O que se diz:** que agências como FBI e CIA já foram invadidas graças a uma quebra de criptografia e que a corrida para a pós-quântica é para fechar a porta depois do roubo.

**O que há de evidência:** não encontrei nenhuma fonte confiável que ligue invasões ao FBI, à CIA ou a qualquer agência a uma quebra de RSA ou de curvas elípticas. Nenhum dos comunicados oficiais, nem a cobertura da CBS, da CyberScoop, do Register ou da Breaking Defense, menciona algo assim. O que existe, e é bem documentado, são invasões reais feitas por caminhos muito mais mundanos. Em 2024, o grupo chinês Salt Typhoon passou mais de um ano dentro de operadoras de telefonia americanas e chegou aos sistemas usados para grampos autorizados pela Justiça. Entrou por falhas em equipamentos sem atualização e por uma conta administrativa sem autenticação em dois fatores. No mesmo ano, o Departamento do Tesouro foi invadido porque atacantes obtiveram uma chave de API de um fornecedor de suporte remoto. Nenhum dos dois casos precisou quebrar criptografia.

E há um ponto em que a teoria toca a realidade: com *harvest now, decrypt later*, é razoável supor que agências de inteligência estrangeiras já guardaram muito tráfego cifrado de governos. Não estar hackeado hoje não significa que esses dados estejam seguros daqui a dez anos.

**Veredito:** especulação. As invasões reais aconteceram sem quebrar criptografia, o que diz mais sobre senhas, atualizações e fornecedores do que sobre matemática.

## Estratégico ou emergência?

Juntando as peças, a leitura mais honesta que consigo fazer é esta. Há razões documentadas para acelerar: as estimativas de qubits caíram por um fator de 20 em seis anos, a IA começou a produzir resultados novos em criptanálise, e o risco de *harvest now, decrypt later* existe independentemente de quando o Q-Day chegar. Há também algo que os governos sabem e não contaram, as tais descobertas reveladas pelas empresas de IA. Isso é fato, e é legítimo ficar desconfortável com ele.

O que não existe, até agora, é qualquer evidência pública de que RSA ou curvas elípticas tenham sido quebrados. As mesmas agências que pedem pressa assinaram, no mesmo dia, que não há ameaça imediata e generalizada. E migrações de criptografia levam anos: a do SHA-1 para o SHA-256 levou mais de uma década. Pedir urgência hoje é a única forma de terminar a tempo.

> A pergunta certa não é se o RSA caiu ontem. É quanto tempo os seus dados precisam continuar secretos, e quanto tempo você vai levar para trocar a fechadura.

## O que fazer, na prática

Para quem constrói software, a lista é parecida com a de qualquer boa higiene, só que com prazo:

1. **Inventário:** descubra onde você usa RSA e ECC. Bibliotecas, certificados, VPN, SSH, assinatura de releases, HSMs, dependências.
2. **Priorize pela vida útil do dado:** comece pelo que precisa continuar secreto por mais tempo e pelo que é difícil de atualizar, como hardware e firmware.
3. **Ative o híbrido onde já é possível:** TLS 1.3 com X25519MLKEM768, OpenSSH recente, bibliotecas atualizadas. Em muitos casos é uma linha de configuração.
4. **Projete para trocar:** agilidade criptográfica significa não espalhar algoritmos fixos pelo código e poder trocá-los sem reescrever o sistema.
5. **Cobre os fornecedores:** pergunte qual é o plano pós-quântico do seu provedor de nuvem, CDN, VPN e HSM. A NSA está fazendo exatamente isso nas compras do governo.

Se quiser um guia mais técnico sobre esquemas híbridos e agilidade criptográfica, escrevi sobre isso em [Criptografia pós-quântica para desenvolvedores](/posts/criptografia-pos-quantica-para-desenvolvedores).

## Em resumo

- O RSA e as curvas elípticas protegem a internet porque fatorar e calcular logaritmos discretos é difícil para computadores clássicos. Um computador quântico grande o bastante, rodando o algoritmo de Shor, quebraria os dois.
- A criptografia pós-quântica (ML-KEM, ML-DSA e SLH-DSA, padronizados pelo NIST em 2024) roda em computadores comuns e resiste aos ataques quânticos conhecidos.
- Em 2 de dezembro, a NSA pediu ação imediata para migrar, citando descobertas de empresas de IA que não detalhou. No mesmo dia, disse com CISA e ONCD que não há ameaça imediata e generalizada.
- O grande adiantamento de prazo, de 2035 para 2030 e 2031, veio da ordem executiva de junho. A data de 2027 para compras novas existe desde 2022.
- Os artigos da Anthropic atacam os reticulados da pós-quântica, não o RSA, e não têm efeito prático nos padrões atuais.
- "RSA já foi quebrado", "a P-256 caiu" e "FBI e CIA foram hackeados por isso" são, até hoje, especulações sem evidência pública. As invasões reais documentadas aconteceram por falhas comuns, não por matemática.

*Fatos apurados até 4 de dezembro de 2026.*

## Fontes

- [NSA urges faster move to quantum-resistant encryption (CyberScoop)](https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/)
- [NSA urges 'immediate' shift to post-quantum encryption for National Security Systems (Breaking Defense)](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/)
- [NSA urges agencies to strengthen defenses as AI and quantum computing threaten encryption (CBS News)](https://www.cbsnews.com/news/nsa-post-quantum-security-ai-quantum-computing/)
- [Calm the FUD down and use post-quantum cryptography, says former NSA cyber boss (The Register)](https://www.theregister.com/security/2026/12/04/calm-the-fud-down-and-use-post-quantum-cryptography-says-former-nsa-cyber-boss/5314463)
- [NCSC statement on recent post-quantum cryptography research (NCSC)](https://ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- [Anthropic's lattice cryptography papers: what they mean for post-quantum security (Tenable)](https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security)
- [The Great Cryptography Crisis of 2026: what's happening and what should you do about it? (VentureBeat)](https://venturebeat.com/security/the-great-cryptography-crisis-of-2026-whats-happening-and-what-should-you-do-about-it)
- [Was RSA-2048 broken? What is confirmed (CVE Tools)](https://cve.tools/blog/was-rsa-broken-what-is-confirmed-december-2026)
- [NSA Advisory Sparks Flurry of "RSA Is Broken" Rumors (BigGo Finance)](https://finance.biggo.com/news/304f3184-798c-42c6-a6da-6c9d0bd9758b)
- [The NSA Just Moved the Post-Quantum Deadline. Here Is What Actually Changed (Security Boulevard)](https://securityboulevard.com/2026/12/the-nsa-just-moved-the-post-quantum-deadline-here-is-what-actually-changed/)
- [Trump order sets 2030 deadline for post-quantum migration (The Hacker News)](https://thehackernews.com/2026/06/trump-order-sets-2030-deadline-for.html)
- [Executive Order 14412: Securing the Nation Against Advanced Cryptographic Attacks (Federal Register)](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks)
- [Q-Day just got closer: three papers in three months (The Quantum Insider)](https://thequantuminsider.com/2026/03/31/q-day-just-got-closer-three-papers-in-three-months-are-rewriting-the-quantum-threat-timeline/)
- [Commercial National Security Algorithm Suite (Wikipedia)](https://en.wikipedia.org/wiki/Commercial_National_Security_Algorithm_Suite)
- [2024 global telecommunications hack (Wikipedia)](https://en.wikipedia.org/wiki/2024_global_telecommunications_hack)
- [2024 United States Department of the Treasury hack (Wikipedia)](https://en.wikipedia.org/wiki/2024_United_States_Department_of_the_Treasury_hack)`,
    },
    en: {
      slug: "nsa-rsa-post-quantum-what-we-know",
      title: "The NSA, RSA and the post-quantum rush: what we know and what's rumor",
      excerpt:
        "The NSA called for immediate action to migrate to post-quantum cryptography, citing AI discoveries it didn't detail. What RSA is, what changes in the deadlines, who is affected and why theories that everything is already broken lack evidence.",
      body: `On Wednesday, December 2, the NSA published an advisory whose title leaves little room for interpretation: immediate actions toward post-quantum cryptography. It asks the owners, operators and vendors of U.S. national security systems to "immediately accelerate" the replacement of the cryptography that protects practically everything we do online. On the same day, the NSA, CISA and the Office of the National Cyber Director signed a separate statement saying that recent advances "do not present an immediate and widespread threat." Asking for speed and for calm at the same time is an odd combination, and the gap between those two messages is where the question that dominated the week was born: what if RSA has already fallen and nobody wants to admit it?

This piece tries to pull those threads apart. First, what RSA is and why it's in the crosshairs. Then, what post-quantum cryptography is, what actually happened in the past few days, what changes in the deadlines and who is affected. Finally, the theories that have been circulating, from "RSA is already broken" to "the FBI and CIA have all been hacked", with the evidence (or lack of it) behind each one.

## RSA in five minutes

RSA was born in 1977, created by Ron Rivest, Adi Shamir and Leonard Adleman, and it's one of the pillars of public-key cryptography. The idea is that each party has two keys: a public one, which can be handed out to the world, and a private one, which never leaves home. What one encrypts, only the other can decrypt. That's what lets your browser talk to your bank without the two of you agreeing on a password beforehand, and what lets an operating system trust an update signed by its vendor.

RSA's security rests on a math problem that is easy to state and very hard to solve: factoring large numbers. Multiplying two primes is easy. Give any calculator 61 and 53 and it returns 3,233 instantly. Going the other way, figuring out which primes produced 3,233, already takes trial and error. Now swap those numbers for primes hundreds of digits long. A 2048-bit RSA key, today's standard, is a number with roughly 617 decimal digits. With classical computers and the best known algorithms, factoring it would take far longer than the age of the universe.

Next to RSA lives elliptic-curve cryptography (ECC), which does the same job with smaller keys and rests on a similar problem, the discrete logarithm. Curves like P-256 and X25519 are in HTTPS, WhatsApp, SSH and Bitcoin wallets. For the purposes of this discussion, RSA and ECC are in the same boat.

## The quantum problem

In 1994, mathematician Peter Shor showed that a sufficiently large quantum computer could solve factoring and the discrete logarithm in feasible time. It isn't a matter of faster brute force: Shor's algorithm exploits quantum physics to find the structure hidden in the problem. If that machine exists, RSA and ECC stop protecting anything.

For decades this was theory. What changed recently is the estimate of how many qubits it would take:

- **2019:** Craig Gidney of Google Quantum AI estimated about 20 million physical qubits to break an RSA-2048 key in around eight hours.
- **May 2025:** Gidney brought that down to fewer than 1 million qubits, running in under a week. The improvement came from algorithms and architecture, not hardware.
- **February 2026:** Australian startup Iceberg Quantum published an estimate below 100,000 qubits, still based on simulation.
- **March 2026:** a Google paper with Dan Boneh (Stanford) and Justin Drake (Ethereum Foundation) estimated fewer than 500,000 qubits to break 256-bit elliptic curves, in minutes. Google set 2029 as its internal target to finish its own migration.

Today's largest quantum computers are still far from that, with noisy qubits in the thousands at most. But the target is coming down faster than the mountain is rising. The day such a machine is ready even has a nickname: Q-Day.

Not all cryptography suffers equally. Symmetric algorithms like AES and hash functions like SHA-256 and SHA-3 are affected by a different quantum algorithm, Grover's, which in practice "halves" the strength of a key. AES-256 remains very secure. The problem is concentrated in public-key cryptography: key exchange and digital signatures.

## Harvest now, decrypt later

If Q-Day is still far away, why the rush? Because of a strategy with a name of its own: *harvest now, decrypt later*. A well-resourced adversary can record encrypted traffic today, such as diplomatic email, military communications, trade secrets and health data, and store it until it has a machine that can open it. The NSA spelled it out in this week's advisory: "Adversaries are already collecting encrypted information to decrypt once the capabilities become available."

That flips the logic of the deadline. The question isn't "when does the quantum computer arrive?" but "how long does this data need to stay secret?". If the answer is 15 years and the migration takes 10, you're already late. Signatures follow a different logic (a forged signature is only useful after Q-Day), but firmware, root certificates and embedded hardware stay in service for decades, and replacing them takes time.

## What post-quantum cryptography is

Post-quantum cryptography (PQC) doesn't use quantum computers. These are classical algorithms that run on your laptop and your phone, but they're built on math problems for which no quantum shortcut is known. After a public competition that opened in 2016, NIST, the U.S. standards institute, published the first standards in August 2024:

- **ML-KEM (FIPS 203)**, formerly Kyber: key exchange, the piece that protects the confidentiality of a connection. It takes over the role of RSA and elliptic-curve Diffie-Hellman.
- **ML-DSA (FIPS 204)**, formerly Dilithium: digital signatures, for certificates, code and documents.
- **SLH-DSA (FIPS 205)**, formerly SPHINCS+: signatures based only on hash functions, slower and larger, but on a very conservative mathematical footing.

In 2025, NIST also picked HQC, based on error-correcting codes, as a backup for ML-KEM, precisely to avoid depending on a single mathematical family.

ML-KEM and ML-DSA are based on lattices. An intuitive way to picture it: imagine a grid of points in hundreds of dimensions, and someone hands you a point that is close to a grid point but nudged off by a bit of noise. Finding the original point is easy in two dimensions and absurdly hard in hundreds. The secret key is knowing the shortcut.

In practice, the migration started a while ago, quietly. Chrome, Firefox and Cloudflare use hybrid key exchange (X25519 combined with ML-KEM) by default. OpenSSH 10 made a hybrid post-quantum scheme its default. Apple's iMessage and Signal have also upgraded their protocols. The hybrid approach combines the classical and post-quantum algorithms: if one fails, the other still protects you.

## The deadline timeline (and what was really moved up)

Part of the confusion comes from mixing different deadlines. It helps to put them in order:

- **2022:** the NSA publishes CNSA 2.0, the algorithm suite for national security systems, already including ML-KEM-1024 and ML-DSA-87. It requires new acquisitions for those systems to be compliant from **January 1, 2027** and targets a full transition by **2035**. The same year, presidential memorandum NSM-10 sets 2035 as the goal for the whole federal government.
- **2024:** NIST publishes the standards and, in a draft guideline (IR 8547), proposes deprecating RSA and ECC after 2030 and disallowing them after 2035.
- **June 2026:** Executive Order 14412 ("Securing the Nation Against Advanced Cryptographic Attacks") pulls the federal deadline in from 2035 to **December 31, 2030** for key establishment and **December 31, 2031** for signatures, for high-value and high-impact systems. Government contractors come in through a procurement rule with a 2030 date.
- **December 2, 2026:** the NSA calls for "immediate" action on national security systems, 30 days before the 2027 date that had been on the calendar since 2022.
- **December 3, 2026:** Cloudflare moves its internal target from 2029 to 2027.

So the idea that "it was supposed to be 2030 and got moved up" is half true. The big acceleration, from 2035 to 2030, happened in June, in an executive order signed with little drama. This week's advisory doesn't change any dates on paper: it changes the tone, from "plan" to "start now", and that's what made a lot of people suspicious.

## What happened in the past few weeks

The order of events matters, because it's what fed the theories.

**November 25.** Computer scientist Scott Aaronson writes that AI labs may be "sitting on one or more bombshells." It was an opinion, not a report, but it got quoted a lot.

**November 28 and 29.** A post on X claims that "a leading AI lab broke RSA-2048." It names no lab and shows no evidence. Elon Musk replies that he had "heard this from a few people," also without details. The rumor spreads.

**November 30.** Anthropic publishes four cryptography papers, with results obtained using unreleased Claude models. The main one describes a new quantum algorithm against the lattice problems behind ML-KEM and ML-DSA. Crucial detail: the attack isn't against RSA, but against the post-quantum algorithms themselves. Even more crucial: it's what cryptographers call "galactic". It only beats existing attacks at key sizes far larger than the ones the standards use. In one step, for real parameters, the algorithm would need to prepare around 2^840 copies of a quantum state, in an observable universe with roughly 2^266 atoms. Anthropic said the results "do not have practical, real-world consequences for today's security systems," but admitted to being "somewhat less confident" in the math of structured lattices over the long run.

**December 1.** The NCSC, the UK's cybersecurity agency, says the research does not represent a threat to ML-KEM and ML-DSA and that its guidance is unchanged: high-priority systems migrated by 2031.

**December 2.** The NSA advisory lands. It cites "discoveries made with frontier AI" that companies disclosed to the government, without saying what they are. It asks for an inventory of where public-key cryptography is used, modernized key infrastructure, TLS services moved to TLS 1.3 with approved profiles, triage of equipment that can't be updated and, for whatever can't be fixed right away, isolation and monitoring. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle sign a joint statement backing the guidance. Members of the House Homeland Security Committee request a classified briefing.

**December 3.** Crypto markets feel it: according to VentureBeat, about $580 million in leveraged positions were liquidated, and CBS reported Bitcoin at a two-year low of around $51,000. Cloudflare CEO Matthew Prince says the company received a confidential briefing and sums it up: "Do not ignore this. Do not underestimate it." Hours later, Rob Joyce, former NSA cybersecurity director, posts on LinkedIn the line that frames this whole debate: "There is no break of RSA." And adds: "This is a strategic call to arms. It is not a tactical emergency."

## What's affected

If you work in tech, you probably touch almost all of this:

- **HTTPS and TLS:** the key exchange of every connection. It's the number one target of *harvest now, decrypt later*. According to Censys data cited in the press, about 80% of internet-facing TLS services still don't offer post-quantum key exchange.
- **VPNs and SSH:** corporate tunnels and server access, often on old equipment.
- **Certificates and PKI:** certificate authorities, root certificates valid for decades, entire chains of trust.
- **Code and firmware signing:** system updates, secure boot, hardware roots of trust. This is where the NSA pushes hardest, because a device bought today may stay in the field for 20 years.
- **Cryptocurrencies:** Bitcoin and Ethereum use elliptic-curve signatures. Addresses that have already exposed their public key become vulnerable on Q-Day, and changing a blockchain's signature scheme requires consensus across the whole network.
- **Encrypted email, smart cards, ID documents and IoT:** anything with an embedded public key and a long service life.

What is **not** at immediate risk: AES-256, SHA-2 and SHA-3. And ML-KEM and ML-DSA themselves still stand, according to Anthropic, the NCSC and the independent review group that analyzed the papers.

## The theories going around

This is the part most people are reading, and the one that needs the most care. The rule I followed: anything with an official or technical source is fact; the rest is speculation, even when it comes from well-known people.

### "RSA-2048 has already been broken"

**The claim:** that some AI lab, or some agency, has already factored an RSA-2048 key, and that the NSA advisory is the polite way of admitting it.

**The evidence:** none that's public. The rumor started with a post that gave no names or data and gained momentum through Musk's reply, which showed nothing either. There is no factored key, no new algorithm and no paper describing the feat. Germany's BSI called the claims "unsubstantiated," according to Reuters. Rob Joyce denied it flatly. And Ciaran Martin, the founding CEO of the UK's NCSC, made an argument that's hard to ignore: if RSA were secretly broken, financial markets, which depend on it for everything, would have reacted far more violently than a crypto sell-off.

**Verdict:** speculation without evidence.

### "It's not RSA, it's the 256-bit curves"

**The claim:** cryptographer Filippo Valsorda noticed a detail in the NSA checklist: the inventory request mentions "elliptic curves other than P-384 or P-521" and doesn't put RSA on the emergency removal list. His reading is that the discovery disclosed by the AI companies affects 256-bit curves such as P-256.

**The evidence:** it's an inference from the wording of a document, made by someone who knows the field very well. It isn't a confirmation. Nobody has published an attack on P-256, and Joyce himself said elliptic-curve cryptography "is still solid," as long as modern key sizes are used.

**Verdict:** the most technical and plausible theory of the week, but still speculation.

### "The NSA has always known more than it says"

**The claim:** that the agency has capabilities the rest of the world doesn't know about, and public advisories are just the tip of the iceberg.

**The evidence:** here, history weighs in. In 2013, documents leaked by Edward Snowden indicated that the NSA had influenced the Dual_EC_DRBG standard, a random number generator that NIST eventually withdrew over suspicions of a backdoor. In 2015, the agency surprised the community by advising against migrating to the very elliptic curves it had been recommending, in order to "wait" for post-quantum algorithms. At the time, cryptographers Neal Koblitz and Alfred Menezes wrote an entire paper listing hypotheses for the change, without reaching a conclusion. In other words, distrusting the NSA has precedent. But precedent isn't proof that a break exists today.

**Verdict:** distrust justified by the past, with no evidence about the present.

### "The FBI, the CIA and the whole government have already been hacked"

**The claim:** that agencies like the FBI and CIA have already been breached thanks to a cryptographic break, and that the rush to post-quantum is about locking the door after the theft.

**The evidence:** I couldn't find any reliable source linking breaches of the FBI, the CIA or any agency to a break of RSA or elliptic curves. None of the official statements, nor the coverage by CBS, CyberScoop, The Register or Breaking Defense, mention anything like it. What does exist, and is well documented, are real breaches carried out through far more mundane routes. In 2024, the Chinese group Salt Typhoon spent more than a year inside U.S. telecom carriers and reached the systems used for court-authorized wiretaps. It got in through flaws in unpatched equipment and an administrative account without two-factor authentication. The same year, the Treasury Department was breached because attackers obtained an API key from a remote-support vendor. Neither case required breaking any cryptography.

And there is one point where the theory touches reality: with *harvest now, decrypt later*, it's reasonable to assume foreign intelligence services have already stored a great deal of encrypted government traffic. Not being hacked today doesn't mean that data will be safe ten years from now.

**Verdict:** speculation. The real breaches happened without breaking cryptography, which says more about passwords, patching and vendors than about math.

## Strategic or emergency?

Putting the pieces together, the most honest reading I can offer is this. There are documented reasons to speed up: qubit estimates have dropped by a factor of 20 in six years, AI has started producing new results in cryptanalysis, and the *harvest now, decrypt later* risk exists regardless of when Q-Day arrives. There's also something governments know and haven't told us, those discoveries disclosed by AI companies. That is a fact, and it's legitimate to feel uneasy about it.

What doesn't exist, so far, is any public evidence that RSA or elliptic curves have been broken. The same agencies asking for speed signed, on the same day, that there's no immediate and widespread threat. And cryptographic migrations take years: the move from SHA-1 to SHA-256 took more than a decade. Calling for urgency today is the only way to finish in time.

> The right question isn't whether RSA fell yesterday. It's how long your data needs to stay secret, and how long it'll take you to change the lock.

## What to do in practice

For people who build software, the list looks like any good hygiene, just with a deadline:

1. **Inventory:** find out where you use RSA and ECC. Libraries, certificates, VPN, SSH, release signing, HSMs, dependencies.
2. **Prioritize by data lifetime:** start with what needs to stay secret the longest and what's hard to update, such as hardware and firmware.
3. **Turn on hybrid where you already can:** TLS 1.3 with X25519MLKEM768, recent OpenSSH, up-to-date libraries. In many cases it's a single line of configuration.
4. **Design to swap:** crypto-agility means not scattering hard-coded algorithms across your code, and being able to replace them without rewriting the system.
5. **Push your vendors:** ask your cloud, CDN, VPN and HSM providers about their post-quantum plans. The NSA is doing exactly that in government procurement.

For a more technical guide to hybrid schemes and crypto-agility, I wrote about it in [Post-Quantum Cryptography for Developers](/en/posts/post-quantum-cryptography-for-developers).

## In short

- RSA and elliptic curves protect the internet because factoring and discrete logarithms are hard for classical computers. A large enough quantum computer running Shor's algorithm would break both.
- Post-quantum cryptography (ML-KEM, ML-DSA and SLH-DSA, standardized by NIST in 2024) runs on ordinary computers and resists known quantum attacks.
- On December 2, the NSA called for immediate action to migrate, citing discoveries by AI companies it didn't detail. The same day, together with CISA and ONCD, it said there is no immediate and widespread threat.
- The big deadline acceleration, from 2035 to 2030 and 2031, came from the June executive order. The 2027 date for new acquisitions has existed since 2022.
- Anthropic's papers target the lattices behind post-quantum cryptography, not RSA, and have no practical effect on today's standards.
- "RSA is already broken", "P-256 has fallen" and "the FBI and CIA were hacked because of it" are, to date, speculation with no public evidence. The documented real breaches happened through ordinary flaws, not math.

*Facts checked as of December 4, 2026.*

## Sources

- [NSA urges faster move to quantum-resistant encryption (CyberScoop)](https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/)
- [NSA urges 'immediate' shift to post-quantum encryption for National Security Systems (Breaking Defense)](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/)
- [NSA urges agencies to strengthen defenses as AI and quantum computing threaten encryption (CBS News)](https://www.cbsnews.com/news/nsa-post-quantum-security-ai-quantum-computing/)
- [Calm the FUD down and use post-quantum cryptography, says former NSA cyber boss (The Register)](https://www.theregister.com/security/2026/12/04/calm-the-fud-down-and-use-post-quantum-cryptography-says-former-nsa-cyber-boss/5314463)
- [NCSC statement on recent post-quantum cryptography research (NCSC)](https://ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- [Anthropic's lattice cryptography papers: what they mean for post-quantum security (Tenable)](https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security)
- [The Great Cryptography Crisis of 2026: what's happening and what should you do about it? (VentureBeat)](https://venturebeat.com/security/the-great-cryptography-crisis-of-2026-whats-happening-and-what-should-you-do-about-it)
- [Was RSA-2048 broken? What is confirmed (CVE Tools)](https://cve.tools/blog/was-rsa-broken-what-is-confirmed-december-2026)
- [NSA Advisory Sparks Flurry of "RSA Is Broken" Rumors (BigGo Finance)](https://finance.biggo.com/news/304f3184-798c-42c6-a6da-6c9d0bd9758b)
- [The NSA Just Moved the Post-Quantum Deadline. Here Is What Actually Changed (Security Boulevard)](https://securityboulevard.com/2026/12/the-nsa-just-moved-the-post-quantum-deadline-here-is-what-actually-changed/)
- [Trump order sets 2030 deadline for post-quantum migration (The Hacker News)](https://thehackernews.com/2026/06/trump-order-sets-2030-deadline-for.html)
- [Executive Order 14412: Securing the Nation Against Advanced Cryptographic Attacks (Federal Register)](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks)
- [Q-Day just got closer: three papers in three months (The Quantum Insider)](https://thequantuminsider.com/2026/03/31/q-day-just-got-closer-three-papers-in-three-months-are-rewriting-the-quantum-threat-timeline/)
- [Commercial National Security Algorithm Suite (Wikipedia)](https://en.wikipedia.org/wiki/Commercial_National_Security_Algorithm_Suite)
- [2024 global telecommunications hack (Wikipedia)](https://en.wikipedia.org/wiki/2024_global_telecommunications_hack)
- [2024 United States Department of the Treasury hack (Wikipedia)](https://en.wikipedia.org/wiki/2024_United_States_Department_of_the_Treasury_hack)`,
    },
  },
  {
    key: "avioes-no-solo",
    cover: "avioes-no-solo",
    tags: ["security", "infra"],
    daysAgo: 0,
    pt: {
      slug: "avioes-no-solo-eua-foi-ataque-hacker",
      title: "Aviões no solo nos EUA: foi ataque hacker?",
      excerpt:
        "Uma falha de telecomunicações parou todos os voos nos Estados Unidos por mais de quatro horas. Não foi um ataque, mas o episódio é uma aula sobre por que cibersegurança também é falar de disponibilidade e resiliência.",
      body: `Na tarde de sexta-feira, 13 de novembro, o céu dos Estados Unidos ficou estranhamente vazio. Às 15h54 no horário da Costa Leste, a FAA, agência que controla o tráfego aéreo do país, mandou parar todas as decolagens em território americano. Quem já estava no ar pôde pousar; quem estava no portão ficou. Foram mais de quatro horas até a liberação, por volta das 20h15, e um rastro de milhares de voos cancelados e atrasados que ainda se estendeu pelo fim de semana. Em poucos minutos, as redes sociais já tinham um veredito: "foi ataque hacker". Não foi. Mas a pergunta merece ser levada a sério, e é justamente aí que mora a lição.

## O que aconteceu

Segundo as autoridades americanas, a origem foi uma falha de telecomunicações que afetou os centros de controle de rota, as instalações que acompanham os aviões em voo de cruzeiro. O secretário de Transportes, Sean Duffy, explicou que switches e roteadores ficaram sobrecarregados de dados e passaram a entregar informações inconsistentes. Não houve perda total de comunicação nem de radar, mas houve lacunas intermitentes. Num sistema em que um controlador precisa confiar cegamente no que vê na tela, "às vezes funciona" equivale a "não funciona".

Relatos posteriores apontam que um equipamento recém-instalado, durante uma troca de cabos de cobre por fibra óptica, teria disparado uma avalanche de tentativas de conexão que derrubou o restante da rede. Até o fechamento desta edição, porém, a causa raiz ainda estava sob investigação, e o próprio chefe da FAA disse que a explicação do roteador não conta a história inteira.

O impacto foi enorme:

- quase **8 mil cancelamentos** e mais de **10 mil atrasos**, incluindo voos de carga;
- centenas de aviões desviados ou de volta ao aeroporto de origem;
- pedido da FAA para que países europeus e o México segurassem os voos com destino aos EUA;
- efeito cascata nos dias seguintes, enquanto companhias reposicionavam aviões e tripulações.

É a terceira parada nacional de decolagens da história do país. As outras duas foram nos ataques de 11 de setembro de 2001 e numa pane de sistema em 2023.

## Então não foi hacker?

Não há nenhum indício disso. O secretário de Segurança Interna, Markwayne Mullin, afirmou que não havia sinal de ataque cibernético nem de interferência estrangeira, e a FAA descartou relação com uma ferramenta de inteligência artificial que tinha acabado de ser ampliada para todos os centros de controle. A tese mais aceita é a mais banal possível: uma mudança na infraestrutura, feita num sistema antigo, que saiu do controle.

E é exatamente por ser banal que o caso interessa a quem trabalha com segurança.

## Por que isso é, sim, um assunto de cibersegurança

Quando se fala em segurança da informação, quase todo mundo pensa em sigilo: senhas vazadas, dados roubados, invasores lendo o que não deviam. Só que a segurança se apoia em três pilares, e a disponibilidade é um deles, ao lado da confidencialidade e da integridade. Um sistema que ninguém consegue usar não está seguro, mesmo que nenhum dado tenha vazado.

Olhe para o episódio com essa lente:

- **O efeito foi idêntico ao de um ataque.** Um ataque de negação de serviço faz exatamente isto: inunda a rede com tráfego até que ela pare de responder. Aqui, o "atacante" foi um equipamento mal configurado. Para quem estava no aeroporto, a diferença não existiu.
- **A fragilidade é a mesma para os dois casos.** Se um único equipamento consegue derrubar uma rede nacional por engano, alguém mal-intencionado também consegue de propósito. Resiliência não protege só contra o acidente; ela reduz o raio de destruição de qualquer coisa que dê errado.
- **Responder "foi hacker?" leva tempo.** Nas primeiras horas, as autoridades só conseguiam dizer que não havia indícios iniciais de ataque. Saber com segurança exige registros detalhados, monitoramento e times que conheçam o comportamento normal da rede. Sem isso, toda pane vira suspeita, e toda invasão pode passar por pane.
- **Legado é dívida de segurança.** Um relatório do órgão de auditoria do governo americano já alertava para cabos de cobre dos anos 1960 e para o risco de mudanças apressadas sobrecarregarem a rede. Sistemas antigos são difíceis de atualizar, de monitorar e de proteger, e cada remendo aumenta a superfície de falha.

## O que fica para quem constrói software

Você não precisa operar uma rede de tráfego aéreo para tirar lições daqui. Elas valem para um e-commerce, um sistema de clínica ou o seu próprio blog:

1. **Trate mudança como risco.** A maior parte das grandes quedas começa com uma alteração legítima. Faça mudanças em etapas pequenas, com janela de execução, plano de reversão testado e alguém olhando os indicadores.
2. **Limite o raio de explosão.** Segmente redes, use limites de taxa e circuit breakers. Um componente com defeito deveria derrubar um pedaço do sistema, nunca o sistema todo.
3. **Tenha um plano B que funcione de verdade.** Uma das perguntas mais repetidas depois do episódio foi por que os sistemas de contingência não assumiram imediatamente. Redundância que nunca foi testada é só uma esperança.
4. **Invista em observabilidade.** Logs, métricas e alertas não servem apenas para depurar. Eles permitem distinguir um ataque de um defeito em minutos, e não em dias.
5. **Ensaie o pior dia.** Simulações de incidente, com papéis claros e comunicação definida, transformam pânico em procedimento.

> Segurança não é só manter os invasores do lado de fora. É garantir que o sistema continue de pé quando alguma coisa, qualquer coisa, der errado.

## Em resumo

- A parada de 13 de novembro foi causada por uma falha de telecomunicações, e não há indícios de ataque hacker.
- Mesmo assim, é um caso de cibersegurança: disponibilidade é um dos pilares da segurança da informação.
- Um erro de configuração e um ataque de negação de serviço produzem o mesmo resultado em uma infraestrutura frágil.
- Gestão de mudanças, segmentação, redundância testada e observabilidade protegem contra os dois cenários.
- Infraestrutura legada é dívida de segurança, e os juros chegam todos de uma vez.

## Fontes

- [2026 FAA ground stop (Wikipedia)](https://en.wikipedia.org/wiki/2026_FAA_ground_stop)
- [FAA ground stop lifted: why were US flights grounded, and what's next? (Al Jazeera)](https://www.aljazeera.com/news/2026/11/14/faa-ground-stop-lifted-why-were-us-flights-grounded-and-whats-next)
- [Some US flights resume after hours-long ground stop (CNN)](https://www.cnn.com/2026/11/13/us/live-news/flights-ground-stop-faa)
- [FAA lifts ground stop as U.S. airports grapple with thousands of canceled flights (NBC News)](https://www.nbcnews.com/news/us-news/live-blog/live-updates-flights-grounded-faa-communications-outage-rcna609268)`,
    },
    en: {
      slug: "planes-grounded-us-was-it-a-cyberattack",
      title: "Planes grounded across the US: was it a cyberattack?",
      excerpt:
        "A telecommunications failure halted every departure in the United States for more than four hours. It wasn't an attack, but the episode is a lesson in why cybersecurity is also about availability and resilience.",
      body: `On the afternoon of Friday, November 13, American skies went strangely quiet. At 3:54 p.m. Eastern, the FAA, the agency that runs the country's air traffic control, ordered a halt to every departure on US soil. Flights already airborne were allowed to land; flights at the gate stayed put. It took more than four hours, until around 8:15 p.m., to lift the order, leaving thousands of cancelled and delayed flights that rippled into the weekend. Within minutes, social media had its verdict: "it was a hack." It wasn't. But the question deserves to be taken seriously, because that is exactly where the lesson lies.

## What happened

According to US officials, the cause was a telecommunications failure affecting the air route traffic control centers, the facilities that track aircraft at cruising altitude. Transportation Secretary Sean Duffy said switches and routers became overloaded with data and started delivering inconsistent information. There was no total loss of communications or radar, but there were intermittent gaps. In a system where a controller must trust the screen completely, "sometimes it works" means "it doesn't work".

Later reports suggest that newly installed equipment, during a copper-to-fiber upgrade, triggered a flood of connection attempts that brought down the rest of the network. As of this writing, however, the root cause was still under investigation, and the FAA's own administrator said the router explanation doesn't tell the whole story.

The impact was huge:

- nearly **8,000 cancellations** and more than **10,000 delays**, including cargo flights;
- hundreds of aircraft diverted or returned to their origin;
- an FAA request for European countries and Mexico to hold US-bound flights;
- a knock-on effect in the following days as airlines repositioned aircraft and crews.

It was the third nationwide departure halt in US history. The other two were during the September 11, 2001 attacks and a system outage in 2023.

## So it wasn't a hack?

There is no evidence of one. Homeland Security Secretary Markwayne Mullin said there was no sign of a cyberattack or foreign interference, and the FAA ruled out any link to an AI tool that had just been expanded to every control center. The leading explanation is as mundane as it gets: a change to old infrastructure that spiraled out of control.

And that is exactly why it matters to anyone who works in security.

## Why this is a cybersecurity story after all

When people hear "information security", most think of secrecy: leaked passwords, stolen data, intruders reading what they shouldn't. But security rests on three pillars, and availability is one of them, alongside confidentiality and integrity. A system nobody can use isn't secure, even if no data ever leaked.

Look at the episode through that lens:

- **The effect was identical to an attack.** A denial-of-service attack does exactly this: it floods the network with traffic until it stops responding. Here the "attacker" was a misbehaving device. For people stuck at the airport, there was no difference.
- **The weakness is the same in both cases.** If a single device can take down a national network by mistake, someone malicious can do it on purpose. Resilience doesn't only protect against accidents; it shrinks the blast radius of anything that goes wrong.
- **Answering "was it a hack?" takes time.** In the first hours, officials could only say there were no initial signs of an attack. Knowing for sure requires detailed logs, monitoring and teams that understand what normal looks like on the network. Without that, every outage looks suspicious, and every intrusion can pass for an outage.
- **Legacy is security debt.** A US government audit report had already warned about copper cabling from the 1960s and about rushed changes overwhelming the network. Old systems are hard to update, monitor and protect, and every patch widens the surface for failure.

## Takeaways for people who build software

You don't need to run an air traffic network to learn from this. These lessons apply to an online store, a clinic's system or your own blog:

1. **Treat change as risk.** Most major outages start with a legitimate change. Roll out in small steps, with a change window, a tested rollback plan and someone watching the dashboards.
2. **Limit the blast radius.** Segment networks, use rate limits and circuit breakers. A faulty component should take down a piece of the system, never the whole thing.
3. **Have a plan B that actually works.** One of the most repeated questions afterwards was why backup systems didn't take over immediately. Redundancy that has never been tested is just hope.
4. **Invest in observability.** Logs, metrics and alerts aren't only for debugging. They let you tell an attack from a defect in minutes, not days.
5. **Rehearse your worst day.** Incident drills, with clear roles and defined communication, turn panic into procedure.

> Security isn't only about keeping intruders out. It's about keeping the system standing when something, anything, goes wrong.

## In short

- The November 13 halt was caused by a telecommunications failure, and there is no evidence of a cyberattack.
- It is still a cybersecurity story: availability is one of the pillars of information security.
- A misconfiguration and a denial-of-service attack produce the same result on fragile infrastructure.
- Change management, segmentation, tested redundancy and observability protect against both scenarios.
- Legacy infrastructure is security debt, and the interest comes due all at once.

## Sources

- [2026 FAA ground stop (Wikipedia)](https://en.wikipedia.org/wiki/2026_FAA_ground_stop)
- [FAA ground stop lifted: why were US flights grounded, and what's next? (Al Jazeera)](https://www.aljazeera.com/news/2026/11/14/faa-ground-stop-lifted-why-were-us-flights-grounded-and-whats-next)
- [Some US flights resume after hours-long ground stop (CNN)](https://www.cnn.com/2026/11/13/us/live-news/flights-ground-stop-faa)
- [FAA lifts ground stop as U.S. airports grapple with thousands of canceled flights (NBC News)](https://www.nbcnews.com/news/us-news/live-blog/live-updates-flights-grounded-faa-communications-outage-rcna609268)`,
    },
  },
];
