# Requirements

**You will:** check that your hosting and your computer are ready.

**You need:** about 15 minutes, and access to your hosting account (or the support chat of your hosting company).

Doing this check first saves hours later. If something here is not ready, fix it now.

## Rule number one: which hosting do you need?

| You want | Hosting you need |
|----------|------------------|
| Admin Panel and Mobile App | Normal **shared hosting** is enough |
| Web App (website) | A **VPS**, which is your own virtual server. Shared hosting is not supported for the website. |

If you are not sure what you have, ask your hosting company: "Is my plan shared hosting or a VPS?"

## For the Admin Panel (your server)

| What | You need |
|------|----------|
| PHP | Version <Ver k="php" /> or higher |
| Database | MySQL |
| Domain | A **sub-domain** for the panel, for example `admin.yourdomain.com` |
| SSL | A certificate, so your address starts with `https://` |
| Cron jobs | Your hosting must allow them (we set one up later) |

These PHP extensions must be switched on. The installer checks them for you and shows any missing ones in red, so you do not need to memorise them:

`exif` (required), `BCMath`, `Ctype`, `cURL`, `DOM`, `Fileinfo`, `Filter`, `Hash`, `JSON`, `Mbstring`, `OpenSSL`, `PCRE`, `PDO`, `pdo_mysql` (or `nd_pdo_mysql` on some hosts), `Session`, `Tokenizer`, `XML`.

### Not sure about your PHP version?

Copy this message and send it to your hosting company's support chat:

> Hello! I am installing a PHP (Laravel) application. Please tell me:
> 1. Which PHP version is my hosting running? I need @@php@@ or higher.
> 2. Are these PHP extensions enabled: exif, BCMath, Ctype, cURL, DOM, Fileinfo, Filter, Hash, JSON, Mbstring, OpenSSL, PCRE, PDO, pdo_mysql, Session, Tokenizer, XML?
> 3. Can I create a sub-domain, a MySQL database and a cron job?
>
> Thank you!

## For the Mobile App (your computer)

You build the app on your own computer (Windows, Mac or Linux).

| What | You need |
|------|----------|
| Flutter (stable channel) | Version <Ver k="flutter" /> |
| Java JDK | Version <Ver k="jdk" /> |
| Android Studio | Latest stable version |
| A Mac with Xcode | Only if you want to publish for iPhone |

You will install these in stage 5. You do not need to do it now.

## For the Web App (your VPS), optional

| What | You need |
|------|----------|
| Server | A VPS with SSH access |
| Free memory | <Ver k="web_ram" /> of free RAM |
| Node.js | Version <Ver k="node" /> |
| Domain | Your main domain, such as `yourdomain.com`, with SSL |

## Quick check

Which of these is true for you? If a box is not ticked, go back and sort it first.

- [ ] I know whether I have shared hosting or a VPS.
- [ ] My PHP version is <Ver k="php" /> or higher (or my host confirmed it will be).
- [ ] I can create a sub-domain for the Admin Panel.
- [ ] I have the CodeCanyon download of eClassify.

## Next

Gather the accounts you will need: [accounts checklist](./accounts-checklist.md).
