/** @type {import('next').NextConfig} */
const nextConfig = {
  // Diz ao Next.js para exportar o projeto como arquivos HTML/estáticos
  output: 'export',
  
  // Necessário porque o site ficará em github.io/Pixel-Convert-EcoStudios/ em vez de github.io/
  basePath: '/Pixel-Convert-EcoStudios',
  
  // Desativa a otimização de imagens do Next.js, pois o GitHub Pages não suporta isso nativamente
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;