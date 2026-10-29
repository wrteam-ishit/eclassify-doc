---
sidebar_position: 12
title: "Put the website on your server"
sidebar_label: "Deploy to your server"
---

# Put the website on your server

**You will:** make your website live on your VPS.

**You need:** the website files uploaded to your server, your `@@paths.web_env@@` file filled in, Node.js installed on the server, and SSH access.

:::danger VPS only
Do not do this on shared hosting. It may not support everything the website needs, and we cannot give support if something goes wrong there.
:::

Choose one way:

- **Automatic:** one command. The easiest.
- **Manual:** step by step. Use it if the automatic way does not work.

## Automatic deployment

1. Connect to your server with SSH.
2. Go to the website folder.
3. Run:

   ```bash
   ./install.sh
   ```

## Manual deployment

These steps use **PM2**, a tool that keeps your website running and restarts it if the server restarts.

### Step 1. Pick a free port

A **port** is a numbered door on your server. Each website on the server needs its own door. Try 8001. Check whether it is free:

```bash
sudo lsof -i -P -n | grep 8001
```

- **Something is shown:** the port is **taken**. Try another number (8000 to 8004) and check again.

  ![Port Occupied](/images/web/port_occupy.png)

- **Nothing is shown:** the port is **free**. Use it.

  ![Available Port](/images/web/available_port.png)

### Step 2. Put the port in two files

Use your free port number in both files.

1. In `@@paths.web_package_json@@`, find the `start` line and change the number after `NODE_PORT=`:

   ```json
   "start": "NODE_ENV=production NODE_PORT=8001 node server.js"
   ```

   ![Package JSON](/images/web/package_json.png)

2. In `@@paths.web_htaccess@@`, change the number in the three lines that contain `127.0.0.1`. Change **only the number** and keep the rest exactly as it is:

   ```text
   RewriteRule ^index.html http://127.0.0.1:8001/$1 [P]
   RewriteRule ^index.php http://127.0.0.1:8001/$1 [P]
   RewriteRule ^/?(.*)$ http://127.0.0.1:8001/$1 [P]
   ```

   ![htaccess file](/images/web/htaccess_file.png)

### Step 3. Install and build

In the website folder run these two commands, one after the other. The first installs the pieces the website needs. The second prepares it for the live site and can take several minutes.

```bash
npm install
npm run build
```

### Step 4. Install PM2 and start the website

```bash
npm install pm2 -g
pm2 start "npm start" -n "YOUR_PROJECT_NAME"
pm2 ls
```

Look at the list `pm2 ls` shows.

- **Status shows an error:** run `pm2 logs`, read the last lines, and contact support with a screenshot if you cannot fix it.

  ![PM2 Error](/images/web/pm2_error.png)

- **Status shows `online`:** it works.

  ![PM2 Success](/images/web/pm2_success.png)

### Step 5. Keep it running after a restart

```bash
pm2 startup
pm2 save
```

`pm2 startup` may print a command for you to copy and run. Do that, then run `pm2 save`.

## Useful PM2 commands

| You want to | Run |
|-------------|-----|
| See what is running | `pm2 ls` |
| Restart (use the number from `pm2 ls`) | `pm2 restart 0` |
| See the website's messages | `pm2 logs` |
| Stop and remove it | `pm2 delete "YOUR_PROJECT_NAME"` |

More about PM2: [official guide](https://pm2.keymetrics.io/docs/usage/quick-start/).

## Check it worked

Open your website address in a browser. Your marketplace loads.

## Next

Your website is live. Optional extras are in [stage 8](../admin-panel-config/twilio-setup.md). To update the website later, see [Updating later](./update-site.md).
