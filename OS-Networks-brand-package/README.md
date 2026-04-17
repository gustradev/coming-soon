OSS Networks — Coming Soon (minimal)

Minimal static coming-soon page using provided brand assets.

## Files added

- index.html — landing page
- styles.css — styling
- script.js — small form handler + WA placeholder

## Preview

- Open `index.html` directly in a browser (static preview)
- Or run a PHP built-in server from this folder to enable the lead-save endpoint:

```bash
cd OS-Networks-brand-package
php -S localhost:8000
# then open http://localhost:8000
```

## Notes

- The form needs a PHP-capable server. `save_lead.php` will be served as plain text on static hosts or Live Server, which causes the "PHP source returned" error.
- Ganti nomor WhatsApp di `script.js` dengan nomor resmi.
- Ganti email di `index.html` dengan kontak resmi sebelum publish.
- The form posts to `save_lead.php` which appends to `leads.csv` and inserts into `first-lead.sqlite`.
- Make sure the folder is writable by the PHP process (e.g. `chmod a+rw .` or adjust ownership) so the script can create `leads.csv` and `first-lead.sqlite`.
- This is a minimal starter; for production, secure inputs, add captcha/rate-limit, and move storage to a proper backend.
