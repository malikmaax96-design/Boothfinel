# New look update (27 December 2026) — do this one

File to upload: `boothdrop-new-look.zip`

1. Open Hostinger File Manager and go into `public_html`.
2. Upload `boothdrop-new-look.zip` there.
3. Tap the ZIP, choose **Extract**, then **Here, replacing existing files**, then **Extract and replace**.
4. Delete the ZIP from `public_html`.
5. Open the site in a private browser window. The pages should be white and gold, and the long text should be closed behind "+" headings.

If the site still looks black, refresh the page two times. Your phone may be showing an old saved copy.

The older steps below are already done.

---

# Fix update (22 December 2026) — do this one

File to upload: `boothdrop-fix-update.zip`

1. Open Hostinger File Manager and go into `public_html`.
2. Upload `boothdrop-fix-update.zip` there.
3. Tap the ZIP, choose **Extract**, then **Here, replacing existing files**, then **Extract and replace**.
4. Delete this one old file by hand: `public_html/booths/360-photo-booth-hire.html`. A ZIP cannot delete files, so this step is needed to remove the 360 Booth page.
5. Delete the ZIP from `public_html`.
6. Open the site in a private browser window and check:
   - Home page: no 360 Booth. Only the LCD SlimPod shows "From £299".
   - `/booths/retro-pod-hire` shows the old Retro Pod.
   - `/booths/vintage-retro-pod-hire` shows the wooden tripod booth.
   - `/booths/magic-mirror-hire` shows "Price on request".

The older steps below are for the first upload and are already done.

---

# How to upload the update to Hostinger

You need one file: `boothdrop-location-update.zip`. Save it on your computer first.

The whole job takes about 10 minutes. Do the steps in order.

Hostinger sometimes changes the names of its buttons. If a button has a slightly different name on your screen, choose the one with the same meaning.

## Step 1: Make a backup (do not skip this)

1. Log in to Hostinger and open **hPanel**.
2. Click **Websites**, then **Manage** next to boothdrop.co.uk.
3. In the left menu, click **Files**, then **File Manager**.
4. You will see a folder called `public_html`. Click it once so it is selected. Do not open it yet.
5. Click **Compress** in the top bar (or right-click the folder and choose **Compress**).
6. Choose **ZIP**. Name it `backup-before-location-update`. Click **Compress**.
7. Wait until the new file `backup-before-location-update.zip` appears.
8. Select that backup file and click **Download**. Keep it on your computer.

Now you have a full copy of the old site.

## Step 2: Upload the new ZIP

1. In File Manager, double-click `public_html` to open it. You should see files like `index.html` and folders like `areas`, `booths` and `images`.
2. Click **Upload** in the top bar.
3. Choose **File**.
4. Pick `boothdrop-location-update.zip` from your computer.
5. Wait until the upload reaches 100%. The ZIP is now inside `public_html`.

## Step 3: Extract the ZIP

1. Inside `public_html`, click `boothdrop-location-update.zip` once to select it.
2. Click **Extract** in the top bar (or right-click and choose **Extract**).
3. It asks where to extract. The folder must be `public_html` itself. In Hostinger this is shown as a dot `.` or as `/public_html`. Do **not** type a new folder name.
4. If it asks about files that already exist, choose **Replace** (or **Overwrite**).
5. Click **Extract** and wait until it finishes.
6. Check: open the `areas` folder. You should see new files such as `photo-booth-hire-royston.html`. If you see a new folder called `boothdrop-location-update` instead, see "If something looks wrong" below.
7. Go back to `public_html`. Select `boothdrop-location-update.zip` and click **Delete**. Delete only this ZIP. Do not delete your backup.

The file `.htaccess` is not in the ZIP. Your current `.htaccess` stays as it is.

## Step 4: Check the site

Open these 4 pages in your browser. Use a private window (Chrome: Ctrl + Shift + N) so you do not see an old saved copy.

1. https://www.boothdrop.co.uk/areas/photo-booth-hire-royston
2. https://www.boothdrop.co.uk/areas/photo-booth-hire-southampton
3. https://www.boothdrop.co.uk/areas/photo-booth-hire-maidstone
4. https://www.boothdrop.co.uk/booths/retro-pod-hire

On each page, check:

- The page opens and looks like the rest of the site.
- The pictures show.
- On the Retro Pod page, scroll down. You should see the gallery "Retro Pod at Real Events" with 5 photos.
- The button "Get a Free Quote" and the phone number work.

Also open https://www.boothdrop.co.uk/sitemap.xml and look for the word `royston`.

If a page looks odd, press Ctrl + F5 (Windows) or Cmd + Shift + R (Mac) to load a fresh copy. If your Hostinger plan has a cache, open **hPanel > Performance > Cache Manager** and click **Purge All**.

## Step 5: Tell Google

Follow section 12 of `LOCATION-UPDATE-REPORT.md` (send the sitemap again and request indexing).

## How to undo everything

If something is wrong and you want the old site back:

1. Open **File Manager**.
2. Open `public_html`. Select everything inside it (Ctrl + A) and click **Delete**.
3. Go up one level, so you can see the `public_html` folder and your file `backup-before-location-update.zip`.
4. If the backup ZIP is not on the server any more, upload the copy from your computer to this level.
5. Select the backup ZIP and click **Extract**. Extract it to the same level (shown as `.`). It contains the `public_html` folder, so the files go back to the right place.
6. Open the website and check it is the old version.

A second way: **hPanel > Files > Backups**. Hostinger keeps its own backups there. Choose **Files backups**, pick a date before the upload, and restore `public_html`.

## If something looks wrong

- **A new folder called `boothdrop-location-update` appeared in `public_html`.** The ZIP was extracted into a new folder. Open that folder, select everything inside, click **Move**, and move it to `public_html`. Choose **Replace** when asked. Then delete the empty folder.
- **A new page shows "Page Not Found".** Check that the file is in the right place, for example `public_html/areas/photo-booth-hire-royston.html`.
- **Pictures are missing.** Check that the `images` folder has files that start with `vintage-retro-pod`.
- **The old Retro Pod picture still shows.** That is your browser's saved copy. Use a private window or press Ctrl + F5.
