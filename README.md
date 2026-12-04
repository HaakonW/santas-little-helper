# 🎅 Santa's Little Helper

> Because Santa has better things to do than fill out web forms.

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)
![Christmas spirit: 100%](https://img.shields.io/badge/Christmas_spirit-100%25-red)

```text
             ★
            /_\
           /o  \
          /_____\
         / o   o \
        /_________\
       / o   o   o \
      /_____________\
            |||

     NORTH POLE ENGINEERING
```

## 🎄 The problem

I just wanted to send Christmas cards to friends and family.

I already had everyone's addresses in Excel, but buying digital stamps from Posten meant entering every recipient manually. Name, address, postal code, letter size. Repeat.

So naturally, I automated it with JavaScript and a little help from AI.

What would have been a tedious afternoon of copying and pasting was done in minutes.

## 🎁 What does it do?

Santa's Little Helper fills out Posten's digital stamp order form directly in your browser.

- ✉️ Selects the small letter option.
- 📋 Fills in names, addresses and postal codes.
- 🛷 Handles up to 10 recipients per order.
- 🔢 Restores leading zeroes in Norwegian postal codes.
- 🎄 Prints festive progress messages in your console.
- 💳 Leaves payment entirely up to you.

No installation. No dependencies. No build step. Just Christmas spirit.

## 🚀 Getting started

### 1. Open Posten

Go to [Posten – Bestill brev](https://sending.posten.no/bestill/brev) and start with an empty order. Dismiss any cookie dialog.

### 2. Open your browser's developer console

| Browser | macOS | Windows / Linux |
| --- | --- | --- |
| Firefox | `Cmd + Option + K` | `Ctrl + Shift + K` |
| Chrome / Edge | `Cmd + Option + J` | `Ctrl + Shift + J` |

### 3. Load the Christmas magic

Open [`santas-postal-automation.js`](./santas-postal-automation.js), review the source code, copy it into the console and press Enter.

You should see something like:

```text
🎄 Ho ho ho! Scriptet er lastet inn!
✅ Nissens verksted er operativt.
📮 Klar for adresser.
🛷 Maks 10 mottakere per sledetur.
🧝 Alvene står klare.
🦌 Rudolf er fulladet.
💳 Nissen har ikke tilgang til Vipps.
```

### 4. Add your recipients

Prepare an array in this format:

```javascript
await addRecipients([
  ['Julenissen', 'Eksempelveien 24', '0001'],
  ['Rudolf', 'Eksempelgata 8', '0002']
]);
```

These are fictional example addresses. Replace them with your own recipients.

Each row must contain the recipient's name, street address and postal code, in that order. Use strings for postal codes to preserve leading zeroes.

Have your addresses in Excel? You can use an AI assistant to convert a non-sensitive example into this array format, or convert your real address list locally. Do not publish personal addresses in this repository.

### 5. Watch the elves work

The script selects the letter size, fills in the form and adds the next recipient automatically.

Once it finishes, **verify every recipient, including the last one, before paying manually on Posten.**

## 🛷 More than 10 recipients?

Even Santa has to respect the limits.

Posten allows a maximum of 10 recipients per order. If you supply more, the script logs a warning and displays the skipped recipients in the console. Only the first 10 are processed.

Complete your order, start a new one and run the script with the remaining recipients. If the page has reloaded, load the script again first.

## 📜 Need help?

```javascript
christmasHelp();
```

If the script stops, check which recipients are already registered before retrying. Do not blindly rerun the entire list, as this may create duplicates.

## 🔒 Privacy and security

The script itself has no backend, analytics, external dependencies or storage. It fills out Posten's existing form in your browser; Posten processes the order data as usual.

Recipient names and skipped addresses may appear in the browser console. Use fictional data for screenshots, screen recordings, bug reports and demonstrations. Never commit real address lists or send codes to GitHub.

Only run browser-console scripts you have reviewed and trust.

## ⚠️ Disclaimer

This is an unofficial community project, not affiliated with or endorsed by Posten Bring AS.

It automates the existing user interface rather than using an official API. Changes to Posten's website may break it. Address validation checks the input format, not whether the address actually exists. Always verify your order before paying.

## 🤝 Contributing

Found a bug? Have an idea? Know a more efficient elf?

Issues and pull requests are welcome. Please use fictional recipient data when reporting problems.

## 📄 License

MIT — see [LICENSE](./LICENSE).

---

**Made with JavaScript, AI, Christmas spirit and an unreasonable dislike of manual labour.**

No elves were harmed during development.

🎅 Merry Scriptmas!
