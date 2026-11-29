import { bindings, defineConfig, defineWorker } from 'cf/config';

function textBinding(value: string | undefined) {
  return value !== undefined ? bindings.text(value) : undefined;
}

export default defineConfig({
  worker: defineWorker({
    name: 'pellegrims-dev',
    entrypoint: 'vinext/server/fetch-handler',
    compatibilityDate: '2026-11-29',
    workersDev: false,
    observability: {
      issues: { enabled: true },
      logs: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: 'none',
      notFoundHandling: 'none',
      runWorkerFirst: ['/*', '!/_next/static/*', '!/*/_next/static/*'],
    },
    env: {
      ASSETS: bindings.assets(),
      SMTP_PASS: bindings.secret(),
      RAINDROP_ACCESS_TOKEN: bindings.secret(),
      CONTACT_MAIL_TO: textBinding(process.env.CONTACT_MAIL_TO),
      SMTP_DKIM_DOMAIN: textBinding(process.env.SMTP_DKIM_DOMAIN),
      SMTP_DKIM_KEY_SELECTOR: textBinding(process.env.SMTP_DKIM_KEY_SELECTOR),
      SMTP_HOST: textBinding(process.env.SMTP_HOST),
      SMTP_PORT: textBinding(process.env.SMTP_PORT),
      SMTP_USER: textBinding(process.env.SMTP_USER),
    },
  }),
});
