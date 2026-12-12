/**
 * FOTOS REAIS do estoque — da própria unidade anunciada, não do modelo.
 *
 * Arquivos em public/imagens/veiculos/reais/<slug>/, já na ordem de exibição:
 * frente em três quartos primeiro (vira a capa no catálogo), depois laterais e
 * traseira, interior e detalhes. Largura e altura vêm do arquivo e permitem à
 * galeria mostrar fotos em pé sem cortar o carro.
 *
 * Para adicionar: salve as fotos na pasta do slug, em ordem (01.jpg, 02.jpg…),
 * e acrescente a lista aqui. O veículo deixa de exibir a nota de imagem
 * ilustrativa automaticamente.
 */

export interface VehiclePhoto {
  src: string;
  width: number;
  height: number;
}

/**
 * Fotos profissionais, tiradas no showroom com a placa da marca.
 * São a melhor apresentação do estoque: abrem a home, a vitrine e o catálogo.
 */
export const professionalPhotos = new Set([
  "fiat-argo-1-0-mt",
  "hyundai-creta-16a-attitude",
  "hyundai-hb20-1-0-mt",
  "chevrolet-onix-lt-1-0-turbo-mt",
  "hyundai-creta-platinum-1-0-turbo-2022",
  "volkswagen-nivus-highline-tsi-2022",
  "citroen-c3-glx-1-4-2012",
]);

/** Fotos de celular na loja da AutosFlow, com a placa da marca. */
export const showroomPhotos = new Set([
  "toyota-corolla-cross-xre-2-0",
  "audi-q3-1-4-tfsi",
  "bmw-x1-s20i-active-flex",
  "honda-fit-lx-cvt",
  "ford-ranger-storm-xls-3-2-diesel",
  "chevrolet-tracker-lt-1-0-turbo-2024",
  "chevrolet-trailblazer-ltz-2-8-diesel",
  "citroen-c3-picasso-exclusive-1-6-at",
  "hyundai-creta-action-1-6-at-2022",
]);

export const vehiclePhotos: Record<string, VehiclePhoto[]> = {
  "hyundai-creta-platinum-1-0-turbo-2022": [
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/01-ba8b76c9.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/02-397bbc17.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/03-459b33d3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/04-4245661a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/05-14351911.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/06-e7120ea8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/07-b0832cf4.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/08-24e45dcf.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/09-03b06538.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/10-0a165776.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/11-c9c8790a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/12-e3b7076f.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/13-355d4fc0.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/14-a86d3784.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/15-2b0abd91.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/16-2b63a884.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/17-0885f89e.jpg",
      width: 1600,
      height: 1202,
    },
  ],
  "hyundai-creta-action-1-6-at-2022": [
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/01-7128c426.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/02-82c2eed8.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/03-b0f02db6.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/04-e65d88ab.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/05-cfd1ffc1.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/06-ad41793d.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/07-17b04778.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/08-e49b87a1.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/09-e0f59d02.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/10-f923f0ff.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/11-48167041.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/12-488da73a.jpg",
      width: 1600,
      height: 900,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-action-1-6-at-2022/13-c7c8c220.jpg",
      width: 1600,
      height: 900,
    },
  ],
  "audi-q3-1-4-tfsi": [
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/01-679d5f24.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/02-f6a883b7.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/03-1b29153d.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/04-519c69df.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/05-745e7d6f.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/06-cfcc79bb.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/07-c6ff8178.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/08-0f0e5a41.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/09-26f4d800.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/10-7d2d6b6d.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/11-7c842c32.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/12-04d32c5b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/13-4ee46215.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/14-20ff4d32.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/15-ae8e001f.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/16-21434b9a.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/17-8ebf49ba.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/audi-q3-1-4-tfsi/18-953271ce.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "fiat-argo-1-0-mt": [
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/01-b2ee6b3a.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/02-c615cd3c.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/03-39d029c5.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/04-0b074c6f.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/05-5c9a8714.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/06-01bd9883.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/07-df82b523.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/08-ea789758.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/09-9ed8216f.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/10-d0afd519.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/11-e4b2efc5.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/12-9440ffb4.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/13-0786821a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/14-000ff074.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/15-39b661bf.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/16-75a97b40.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/17-1baf9fa4.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/18-e30cc23c.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/19-483596b8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/fiat-argo-1-0-mt/20-8ac7f1e1.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "bmw-x1-s20i-active-flex": [
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/01-6d1281ee.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/02-2b325fbe.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/03-82e4769d.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/04-e553706a.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/05-99aa49fd.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/06-a02cebb9.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/07-e680dd90.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/08-90846c0b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/09-486655c8.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/10-9e6f248d.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/11-63d73541.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/12-baa31d56.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/13-a67bfc17.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/14-4ea0ff3f.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/15-d0c3adc8.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/16-eb408f53.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/17-81378ce4.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/18-15815574.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-s20i-active-flex/19-63b3a131.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "hyundai-creta-16a-attitude": [
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/01-f1d1e370.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/02-ce902266.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/03-511eaf3f.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/04-7454cd9a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/05-2c3917c6.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/06-00939dc8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/07-aaa7cd4b.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/08-da6810c2.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/09-11dfe724.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/10-56507cde.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/11-cb6c8020.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/12-204aee25.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/13-e0473bdc.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/14-f652e23d.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/15-c8e73c43.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/16-f368edcc.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/17-a7379564.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/18-ad13d12c.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/19-5794eba3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-creta-16a-attitude/20-2d996c69.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "hyundai-hb20-1-0-mt": [
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/01-6f9d7f41.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/02-43efc875.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/03-1353bf24.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/04-1da45cef.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/05-036a6b1b.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/06-b6944cf2.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/07-58d9a714.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/08-b2c2b836.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/09-a3a5cf78.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/10-eb427e8a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/11-80dc5cb3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/12-feb7c1d8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/13-0abdc4b8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/14-38c0982d.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/15-204a48b1.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/16-07700291.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/17-c3a18b99.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/18-017fe170.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/19-97021df4.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/hyundai-hb20-1-0-mt/20-d473a3f2.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "toyota-corolla-cross-xre-2-0": [
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/01-08a7d72e.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/02-15d64527.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/03-052b8408.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/04-8b20441d.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/05-1d596544.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/06-c5cae260.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/07-b3038ff3.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/08-d14e5bba.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/09-57ba46ef.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/10-f043ad09.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/11-1f9560f5.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/12-74ddaa71.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/13-3a4d9b1b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/14-0fe88170.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/15-0cfd44b9.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/16-7b3c8bac.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/17-6c92d27a.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/18-3fe8e9fa.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/19-86e9da45.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/20-e042f64b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/21-996f60f1.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xre-2-0/22-27b16cb5.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "honda-fit-lx-cvt": [
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/01-3677c06a.jpg",
      width: 1600,
      height: 1310,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/02-fbc3e315.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/03-0e10ddce.jpg",
      width: 1384,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/04-0d6fa8c8.jpg",
      width: 1600,
      height: 1068,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/05-96c1a38d.jpg",
      width: 1600,
      height: 1338,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/06-91288b0a.jpg",
      width: 1600,
      height: 1590,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/07-f4b54d77.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/08-69683cb0.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/09-227a30be.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/10-2e1194b3.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/11-97b2613b.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/12-8d77519d.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/13-59dc20f4.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/14-3c0ab668.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/honda-fit-lx-cvt/15-0acea31f.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "volkswagen-nivus-highline-tsi-2022": [
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/01-05942b24.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/02-fd2efca1.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/03-7ca445dd.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/04-bb93831d.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/05-ddacb188.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/06-d118eb53.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/07-17321ffb.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/08-c14b20cf.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/09-dd391f44.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/10-4c1766e8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/11-a19d54bb.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/12-24d74479.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/13-8f0206d9.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/14-977eae24.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/15-2a6acfaa.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/16-0e4194e7.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/17-72738743.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/volkswagen-nivus-highline-tsi-2022/18-c46febd3.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "toyota-corolla-cross-xrx-hybrid": [
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/01-1f54353e.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/02-89124508.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/03-2a0ad177.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/04-8dc10a96.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/05-14b7bced.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/06-3ae0ff1b.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/07-3ee32934.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/08-7d845f9c.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/09-3faf9da1.jpg",
      width: 900,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/toyota-corolla-cross-xrx-hybrid/10-7dea4826.jpg",
      width: 1600,
      height: 900,
    },
  ],
  "chevrolet-onix-lt-1-0-turbo-mt": [
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/01-5158248e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/02-becb43e9.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/03-fda188dc.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/04-4701603a.jpg",
      width: 1280,
      height: 962,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/05-19de84ab.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/06-bb4ad03b.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/07-60344a32.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/08-b08a09cd.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/09-c2decc07.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/10-1f22cf65.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/11-4001b69c.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/12-2cb27224.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/13-3dfee657.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/14-98ab0cbc.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/15-8b43d2f3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/16-23a27d96.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/17-4c3b500d.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/18-0600c2ca.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/19-81565a82.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-onix-lt-1-0-turbo-mt/20-ca3d4e71.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "bmw-x1-sdrive20i-activeflex-2021": [
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/01-dc2f3763.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/02-3996b7b2.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/03-adb0f60e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/04-fd5f0b7e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/05-88dce78a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/06-a979d9eb.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/07-f932d7ff.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/08-6f0ad0e4.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/09-93bc1fd7.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/10-45e65439.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/11-5b70c32b.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/12-694db7be.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/13-a71c43c3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/14-b448feb1.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/15-4847e91d.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/16-ef121fde.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/bmw-x1-sdrive20i-activeflex-2021/17-fce2274c.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "ford-ranger-storm-xls-3-2-diesel": [
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/01-785a1af7.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/02-488a472b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/03-1f5b6987.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/04-c0cbd23f.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/05-881ba7d2.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/06-aa8aadf2.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/07-7c55aad4.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/08-b01c34b8.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/09-31bb3e1e.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/10-44f5f5b8.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/11-b344709a.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/12-dc0b2754.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/13-eacd92ba.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/14-7a97c4f5.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/15-71bcf0bd.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/16-67209ee8.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/17-4e0c813d.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/18-907931fe.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/19-e6727713.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/20-bd6a10f9.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/21-577e058e.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/22-336bf0c5.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/23-30333ff3.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/24-615c3588.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/ford-ranger-storm-xls-3-2-diesel/25-e2271cd7.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "chevrolet-tracker-lt-1-0-turbo-2024": [
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/01-88837e72.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/02-601580e3.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/03-22215346.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/04-26253535.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/05-0af80bfb.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/06-7928a756.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/07-46e5a23f.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/08-68bc5650.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/09-e734489b.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/11-1b5b4fbc.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/12-1e0e5cab.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/13-b45ee500.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/14-493d0d16.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/15-e6a24945.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/16-713f01b7.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/17-8d8f72f4.jpg",
      width: 1600,
      height: 1200,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/18-e78d95a1.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/19-39f0369f.jpg",
      width: 1200,
      height: 1600,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-tracker-lt-1-0-turbo-2024/20-948efc05.jpg",
      width: 1600,
      height: 1200,
    },
  ],
  "chevrolet-trailblazer-ltz-2-8-diesel": [
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/01-aeb78629.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/02-292dec9a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/03-c78637f3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/04-f50725bd.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/05-a7bf8605.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/06-8589b5f7.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/07-507971ba.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/08-d0621903.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/09-07a7fe5a.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/10-778f08eb.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/11-f9d5d4d3.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/12-1799462e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/13-b15bfc33.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/14-35131b20.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/15-2d98fcdd.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/16-548fccc8.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/17-4dea9b09.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/chevrolet-trailblazer-ltz-2-8-diesel/18-c9dbe4ab.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "citroen-c3-picasso-exclusive-1-6-at": [
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/01-de0a91e9.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/02-ce047d1f.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/03-69830358.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/04-55f2b678.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/05-aa36f90f.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/06-77bedd0e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/07-8888b9bf.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/08-08c75e3e.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/09-749e7c48.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/10-9cb52826.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/11-ee3f5fe9.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/12-bfaab279.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/13-229c3f52.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/14-7aa33bcd.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/15-7dac6033.jpg",
      width: 1280,
      height: 960,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-picasso-exclusive-1-6-at/16-5f34ae70.jpg",
      width: 1280,
      height: 960,
    },
  ],
  "citroen-c3-glx-1-4-2012": [
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/01-0f149a2f.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/02-8d81a4d3.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/03-88ae2a5a.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/04-f41e229d.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/05-5d16b93b.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/06-d2510789.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/07-545c4956.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/08-33e7da83.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/09-b263d90c.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/10-7dbbf795.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/11-5a914ca4.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/12-01206152.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/13-f6f8b6b1.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/14-40987196.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/15-cec78bf6.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/16-e6546ae8.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/17-3af8928f.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/18-f0dade58.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/19-b392f6ec.jpg",
      width: 1600,
      height: 1202,
    },
    {
      src: "/imagens/veiculos/reais/citroen-c3-glx-1-4-2012/20-fe28fe8e.jpg",
      width: 1600,
      height: 1202,
    },
  ],
};
