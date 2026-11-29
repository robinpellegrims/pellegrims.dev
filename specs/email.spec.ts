import { EventEmitter } from 'node:events';
import { connect } from 'node:tls';
import nodemailer from 'nodemailer';
import { sendEmailViaSmtp } from '../utils/email';

jest.mock('node:tls', () => ({ connect: jest.fn() }));
jest.mock('nodemailer', () => ({
  __esModule: true,
  default: { createTransport: jest.fn() },
}));

test('keeps the SMTP hostname for verified TLS and passes the secured socket to Nodemailer', async () => {
  const socket = Object.assign(new EventEmitter(), {
    setTimeout: jest.fn(),
    destroy: jest.fn(),
  });
  (connect as jest.Mock).mockReturnValue(socket);
  const sendMail = jest.fn().mockResolvedValue({});
  (nodemailer.createTransport as jest.Mock).mockReturnValue({ sendMail });

  await sendEmailViaSmtp(
    { host: 'smtp.example.test', port: 465, user: 'user', pass: 'pass' },
    {
      from: 'from@example.test',
      to: 'to@example.test',
      subject: 'Test',
      text: 'Test',
    },
  );

  const options = (nodemailer.createTransport as jest.Mock).mock.calls[0][0];
  const callback = jest.fn();
  options.getSocket({}, callback);
  expect(connect).toHaveBeenCalledWith({
    host: 'smtp.example.test',
    port: 465,
    servername: 'smtp.example.test',
  });
  socket.emit('secureConnect');
  expect(callback).toHaveBeenCalledWith(null, {
    connection: socket,
    secured: true,
  });
  expect(sendMail).toHaveBeenCalledTimes(1);
});
