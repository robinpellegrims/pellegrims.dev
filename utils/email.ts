import nodemailer from 'nodemailer';
import { connect } from 'node:tls';

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
}

export interface EmailMessage {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}

export async function sendEmailViaSmtp(
  config: SmtpConfig,
  email: EmailMessage,
): Promise<void> {
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: true,
    auth: { user: config.user, pass: config.pass },
    // Keep the hostname for TLS verification on runtimes that proxy sockets.
    getSocket(_options, callback) {
      const socket = connect({
        host: config.host,
        port: config.port,
        servername: config.host,
      });
      const onError = (error: Error) => callback(error);
      socket.once('error', onError);
      socket.once('secureConnect', () => {
        socket.off('error', onError);
        socket.setTimeout(0);
        callback(null, { connection: socket, secured: true });
      });
      socket.setTimeout(15_000, () => {
        socket.destroy(new Error('SMTP TLS connection timed out'));
      });
    },
  });
  await transport.sendMail(email);
}
