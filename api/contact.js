/* Vercel function: receives the contact form and emails it to Sara through her Gmail account.
   Needs two environment variables, set in the Vercel dashboard (never in the code):
     GMAIL_USER          the Gmail address that sends and receives, for example saradiamonds18@gmail.com
     GMAIL_APP_PASSWORD  a Google "app password" for that account (not the normal password)
   Optional: CONTACT_TO  deliver to a different address than GMAIL_USER.
   Until the two variables are set, this answers 503 and the website falls back to opening the visitor's email app. */
const nodemailer = require('nodemailer');

const MAX = { name: 120, email: 200, phone: 60, message: 5000 };
const clean = (v, max) => String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\n/g, ' ');

function fromThisSite(origin) {
  if (!origin) return true; // non-browser callers send no Origin; the checks below still apply
  let host = '';
  try { host = new URL(origin).hostname; } catch (e) { return false; }
  return host === 'sara-diamonds.com' || host === 'www.sara-diamonds.com' ||
    (host.startsWith('sara-s-site') && host.endsWith('.vercel.app')) ||
    host === 'localhost' || host === '127.0.0.1';
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method_not_allowed' }); }
  if (!fromThisSite(req.headers.origin)) return res.status(403).json({ error: 'forbidden' });

  const user = process.env.GMAIL_USER, pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return res.status(503).json({ error: 'not_configured' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  if (body.botcheck) return res.status(200).json({ ok: true }); // spam trap: pretend it worked, send nothing

  const name = oneLine(body.name, MAX.name);
  const email = oneLine(body.email, MAX.email);
  const phone = oneLine(body.phone, MAX.phone);
  const message = clean(body.message, MAX.message);
  const pref = ['Email', 'Phone', 'WhatsApp'].includes(body.contact_preference) ? body.contact_preference : 'Email';
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'invalid' });
  if ((pref === 'Phone' || pref === 'WhatsApp') && !phone) return res.status(400).json({ error: 'invalid' });

  try {
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transporter.sendMail({
      from: '"Sara Diamonds website" <' + user + '>',
      to: process.env.CONTACT_TO || user,
      replyTo: email, // pressing Reply answers the visitor directly
      subject: 'Website message from ' + name,
      text: ['Name: ' + name, 'Email: ' + email, 'Phone: ' + (phone || '-'), 'Preferred way to be contacted: ' + pref, '', message].join('\n')
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact form: send failed', err && err.code ? err.code : 'unknown'); // never log the visitor's message
    return res.status(502).json({ error: 'send_failed' });
  }
};
