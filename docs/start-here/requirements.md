# Requirements

:::caution Draft
Values come from one file (`versions.json`). Items marked "to verify" are being confirmed.
:::

Check this page **before** you start. It lists everything you need for each part.

## The one rule about hosting

| You want | Hosting you need |
|----------|------------------|
| Admin Panel + Mobile App | Normal shared hosting is enough |
| Web App | A **VPS** (your own virtual server). Shared hosting is not supported. |

## Admin Panel

| Requirement | Value |
|-------------|-------|
| PHP | <Ver k="php" /> or higher |
| Database | MySQL (the `pdo_mysql` extension, or `nd_pdo_mysql` on some hosts) |
| Domain | A sub-domain for the panel, for example `admin.yourdomain.com` |
| Extra | Cron job support (see [Cron job setup](../admin-panel-config/cron-job-setup.md)) |

PHP extensions that must be turned on: `exif`, `BCMath`, `Ctype`, `cURL`, `DOM`, `Fileinfo`, `Filter`, `Hash`, `JSON`, `Mbstring`, `OpenSSL`, `PCRE`, `PDO`, `pdo_mysql`, `Session`, `Tokenizer`, `XML`. The installer checks these for you and shows missing ones in red.

## Mobile App (your computer)

| Requirement | Value |
|-------------|-------|
| Flutter (stable channel) | <Ver k="flutter" /> |
| Java JDK | <Ver k="jdk" /> |
| Android Studio | Latest stable (to verify) |
| Mac with Xcode | Needed only to build for iPhone (version to verify) |

How to install them: [Flutter and Java setup](../mobile-app/setup-jdk.mdx).

## Web App (your VPS)

| Requirement | Value |
|-------------|-------|
| Server | VPS with SSH access |
| Memory | <Ver k="web_ram" /> free RAM |
| Node.js | <Ver k="node" /> |
| Domain | Your main domain, with an SSL certificate (https) |

## Accounts you will need

See the [accounts checklist](./accounts-checklist.md).

## Check your versions

On your computer, for the Mobile App:

```bash
flutter --version   # should show @@flutter@@
java -version       # should show @@jdk@@
```

On your VPS, for the Web App:

```bash
node -v   # should start with v@@node@@
```
