import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin();

const OLD_ISADORA = 'automacao-horas-extras-n8n-slack';
const NEW_ISADORA = 'isadora-assistente-horas-extras-google-chat';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Slugs antigos de cases renomeados: 308 para não quebrar links já compartilhados.
  async redirects() {
    return [
      {
        source: `/:locale(pt|en)/projetos/${OLD_ISADORA}`,
        destination: `/:locale/projetos/${NEW_ISADORA}`,
        permanent: true,
      },
      {
        source: `/projetos/${OLD_ISADORA}`,
        destination: `/pt/projetos/${NEW_ISADORA}`,
        permanent: true,
      },
    ];
  },
};
 
export default withNextIntl(nextConfig);
