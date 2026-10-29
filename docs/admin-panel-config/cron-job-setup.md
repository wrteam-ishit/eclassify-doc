---
sidebar_position: 4
sidebar_label: "Turn on scheduled tasks"
---

# Turn on scheduled tasks (cron job)

**You will:** tell your server to wake the Admin Panel up every minute so it can do background jobs.

**You need:** your hosting login (the same control panel as before) and your Admin Panel address.

## What is this and why do I need it?

Some jobs must run on their own, like sending queued emails. A **cron job** is a timer on your server. We set it to ping your Admin Panel **every minute**. Without it those jobs never run.

## Step 1. Find Cron Jobs

In your hosting control panel look for **Cron Jobs**.

<Shot id="admin-cron-01-find" alt="Hosting control panel with the Cron Jobs icon highlighted" desc="cPanel home screen with the Cron Jobs icon highlighted in the Advanced section." size="1200x600" />

## Step 2. Set it to run every minute

In the schedule choose **Every minute** (or **Once per minute**). If it asks for the five boxes yourself, type `* * * * *`.

<Shot id="admin-cron-02-schedule" alt="Cron Jobs form with the schedule set to once per minute" desc="cPanel Add New Cron Job form with Common Settings set to 'Once Per Minute (* * * * *)'. Highlight that field." size="1200x700" />

## Step 3. Paste the command

Copy the command below into the **Command** box. **Change the address** to your own Admin Panel address.

```bash
curl -s "https://admin.yourdomain.com/run-scheduler" > /dev/null 2>&1
```

Click **Add New Cron Job**.

:::caution Use your own address
`admin.yourdomain.com` is an example. Replace it with the sub-domain you created.
:::

<Shot id="admin-cron-03-command" alt="Cron Jobs form with the command pasted in" desc="Command field filled with the curl command using a placeholder domain. Highlight the Add New Cron Job button." size="1200x700" />

### If that does not work

Try these in order. Use only one.

**Option 2: `wget`** (if your server does not have `curl`):

```bash
wget -q "https://admin.yourdomain.com/run-scheduler" > /dev/null 2>&1
```

**Option 3: run it from inside your server** (if the web address method does not work). Replace the path with the real folder where you uploaded the Admin Panel:

```bash
cd /path/to/your/admin-folder && php artisan schedule:run
```

Not sure of the path? Ask your hosting company: "What is the full folder path of admin.yourdomain.com?"

## Check it worked

Wait a few minutes, then check that background jobs run, for example that queued emails go out and no new errors appear in your server's error log.

## If something is wrong

1. Check the address in the command is exactly your Admin Panel's, with `https://`.
2. Ask your host whether `curl` or `wget` is available.
3. For Option 3, check the folder path.
4. Make sure your hosting plan allows cron jobs.
5. Look at your server's error log for messages.

## Next

Your Admin Panel is installed. Next: [connect Firebase](../mobile-app/integrate-firebase.md) for login and notifications.
