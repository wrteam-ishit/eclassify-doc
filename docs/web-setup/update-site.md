---
sidebar_position: 13
title: "Update the website"
sidebar_label: "Update the website"
---

# Update the website

**You will:** move your website to a newer version of eClassify without losing your settings.

**You need:** the new website files, SSH access to your server, and the notes from when you first set it up.

:::tip Update the Admin Panel first
Update your [Admin Panel](../admin-panel-config/admin-system-update.md) before the website.
:::

## Step 1. Back up what is on the server

Before you delete or overwrite anything, make a full copy of your current website folder, for example by downloading it to your computer or copying it to another folder on the server.

You will copy your settings from this backup in Step 4.

## Step 2. Note your port

Your website runs on a numbered **port**. You need the same one again.

1. In your backup, open `@@paths.web_package_json@@` and find the number after `NODE_PORT=` in the `start` line.

   Or, on the server, run:

   ```bash
   pm2 logs
   ```

   and look for the `NODE_PORT` value.

   ![Web running port](/images/web/web_running_port.png)

2. Write the number down.

## Step 3. Upload the new version

Delete the old website files on the server (you have a backup) and upload the new ones, using File Manager or FileZilla.

## Step 4. Bring your settings across

Open the **new** files and copy your values from the backup. Do **not** just overwrite the new files with the old ones, because the new version may have new settings.

| File | What to do |
|------|------------|
| `@@paths.web_env@@` | Copy your values (addresses, Firebase keys, title, default country) into the **new** file. Leave any new lines as they are. |
| `@@paths.web_sw@@` | Copy your Firebase values into the new file. |
| `@@paths.web_package_json@@` | In the `start` line, set `NODE_PORT=` to your port. |
| `@@paths.web_htaccess@@` | Set the port in the three lines with `127.0.0.1`. Change only the number. |

![Package port](/images/web/package_port.png)

![htaccess port](/images/web/htaccess_port.png)

## Step 5. Install and build

Connect with SSH, go to the website folder and run:

```bash
npm install
npm run build
```

## Step 6. Restart the website

Run `pm2 ls` to find your website's number, then restart it. Replace `0` with your number:

```bash
pm2 restart 0
```

![restart pm2 process](/images/web/restart_pm2_process.png)

## Check it worked

Open your website in a browser. It loads and shows the new version. If something is wrong, run `pm2 logs` and read the last lines.

## Next

Your website is up to date.
