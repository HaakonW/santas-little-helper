/**
 * 🎅 Santa's Postal Automation
 *
 * Built by North Pole Engineering™
 * Powered by JavaScript, Christmas spirit
 * and an unreasonable dislike of manual labour.
 *
 * No elves were harmed during development.
 */

(function initializeChristmasMagic() {
  const MAX_RECIPIENTS = 10;

  const styles = {
    santa: 'color: #e63946; font-weight: bold; font-size: 14px;',
    tree: 'color: #2ecc71; font-weight: bold;',
    gold: 'color: #eab308; font-weight: bold;',
    snow: 'color: #94a3b8;',
    error: 'color: #ef4444; font-weight: bold;'
  };

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function waitFor(findElement, description, timeout = 10000) {
    const start = Date.now();

    while (Date.now() - start < timeout) {
      const element = findElement();

      if (
        element &&
        !element.disabled &&
        element.getClientRects().length
      ) {
        return element;
      }

      await sleep(100);
    }

    throw new Error(`Fant ikke ${description}`);
  }

  function setInput(selector, value) {
    const input = document.querySelector(selector);

    if (!input) {
      throw new Error(`Fant ikke ${selector}`);
    }

    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    ).set;

    input.focus();
    setter.call(input, value);

    input.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    input.dispatchEvent(
      new Event('change', { bubbles: true })
    );

    input.blur();
  }

  async function selectSmallLetter() {
    const label = await waitFor(
      () => document.querySelector(
        'input[name="size"][value="small"]'
      )?.closest('label'),
      'Lite brev'
    );

    label.click();
  }

  function findAddRecipientButton() {
    return [...document.querySelectorAll('button, a')]
      .find(element =>
        element.innerText.trim().toLowerCase()
          .includes('legg til flere mottakere') &&
        element.getClientRects().length
      );
  }

  function validateRecipients(recipients) {
    if (!Array.isArray(recipients)) {
      throw new Error('Mottakerlisten må være et array.');
    }

    return recipients.map((recipient, index) => {
      if (!Array.isArray(recipient)) {
        throw new Error(`Ugyldig mottaker på rad ${index + 1}`);
      }

      const [name, address, postalCode] = recipient;

      const normalizedPostalCode = String(postalCode ?? '')
        .trim()
        .padStart(4, '0');

      if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof address !== 'string' ||
        !address.trim() ||
        postalCode == null ||
        !String(postalCode).trim() ||
        !/^\d{4}$/.test(normalizedPostalCode) ||
        normalizedPostalCode === '0000'
      ) {
        throw new Error(
          `Ufullstendig eller ugyldig adresse på rad ${index + 1}`
        );
      }

      return [
        name.trim(),
        address.trim(),
        normalizedPostalCode
      ];
    });
  }

  function printProgress(completed, total) {
    const percentage = Math.round(completed / total * 100);

    const progressBar =
      '🎁'.repeat(completed) +
      '⬜'.repeat(total - completed);

    console.log(
      `%c${progressBar} ${percentage}%`,
      styles.tree
    );
  }

  function christmasHelp() {
    console.log(
      '%c📜 NISSENS BRUKSANVISNING',
      styles.santa
    );

    console.log(`
🎄 1. Åpne Postens bestillingsside:
https://sending.posten.no/bestill/brev

🎄 2. Start med en tom bestilling.

🎄 3. Kjør addRecipients med adressene dine:

await addRecipients([
  ['Julenissen', 'Eksempelveien 24', '0001'],
  ['Reinsdyret Rudolf', 'Eksempelgata 8', '0002']
]);

Eksemplene er fiktive. Bruk dine egne adresser.

🎄 4. Len deg tilbake og nyt julemagien.

🎄 5. Kontroller bestillingen og betal manuelt.

⚠️ Maks 10 mottakere per bestilling.
💳 Scriptet gjennomfører aldri betaling.
🔒 Adressene behandles i nettleseren din.
    `);
  }

  let isRunning = false;

  async function addRecipients(recipients) {
    if (isRunning) {
      console.error(
        '🎅 Ro ned! Nissen er allerede ute på tur.'
      );
      return;
    }

    isRunning = true;

    const startTime = performance.now();
    let completed = 0;

    try {
      recipients = validateRecipients(recipients);

      if (!recipients.length) {
        console.warn(
          '🥺 Sleden er tom! Ingen mottakere funnet.'
        );
        return;
      }

      if (recipients.length > MAX_RECIPIENTS) {
        console.error(
          '%c🦌 RUDOLF HAR OVERLAST!',
          styles.error
        );

        console.warn(
          `Sleden har bare plass til ${MAX_RECIPIENTS} mottakere.`
        );

        console.warn(
          `De neste ${recipients.length - MAX_RECIPIENTS} ` +
          'må vente på neste sledetur.'
        );

        console.log(
          '📋 Disse mottakerne blir IKKE behandlet:'
        );

        console.table(
          recipients.slice(MAX_RECIPIENTS)
        );

        recipients = recipients.slice(0, MAX_RECIPIENTS);
      }

      console.log(
        '%c🎅 HO HO HO! VI ER I GANG!',
        styles.santa
      );

      console.log(
        `%c🛷 Sleden er lastet med ${recipients.length} julekort.`,
        styles.gold
      );

      console.log(
        '🦌 Rudolf navigerer. Alvene jobber. Du slapper av.'
      );

      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');

      for (const [index, recipient] of recipients.entries()) {
        const [name, address, postalCode] = recipient;

        console.log(
          `%c🎄 ${index + 1}/${recipients.length}: ${name}`,
          styles.tree
        );

        console.log('  ✉️ Pakker julekortet...');

        await selectSmallLetter();

        await waitFor(
          () => document.querySelector('input[name="name"]'),
          'Mottakers navn'
        );

        console.log('  🧝 Alvene fyller ut adressen...');

        setInput('input[name="name"]', name);
        setInput('#regletter-recipient-address', address);
        setInput('#receiverPostalCode', postalCode);

        await sleep(1500);

        const continueButton = await waitFor(
          () => document.querySelector('#next_page'),
          'Fortsett'
        );

        console.log('  🦌 Rudolf tar av...');

        continueButton.click();

        if (index < recipients.length - 1) {
          const addButton = await waitFor(
            findAddRecipientButton,
            'Legg til flere mottakere'
          );

          completed++;

          console.log(
            `%c  ✅ ${name} er på nissens liste!`,
            styles.tree
          );

          printProgress(completed, recipients.length);

          addButton.click();
          await sleep(500);
        } else {
          await sleep(1500);

          console.log(
            '  🎁 Siste mottaker sendt til Posten for behandling.'
          );

          console.log(
            '  🔍 Kontroller at mottakeren er registrert.'
          );
        }
      }

      const elapsedSeconds = (
        (performance.now() - startTime) / 1000
      ).toFixed(1);

      console.log(`
%c
       *    .  *       .
   .      _______   *
         /       \\
        /  HO HO  \\
       /    HO!    \\
      /_____________\\
      |   🎁  🎁   |
      |_____________|

  🎄 CHRISTMAS MAGIC COMPLETE 🎄
      `, styles.tree);

      console.log(
        `%c🎁 ${recipients.length} mottakere behandlet.`,
        styles.gold
      );

      console.log(
        `⏱️ Alvenes arbeidstid: ${elapsedSeconds} sekunder.`
      );

      console.log('☕ Tid spart kan brukes på gløgg.');
      console.log('🍪 Eller pepperkaker. Helst begge deler.');

      console.log(
        '%c💳 Kontroller bestillingen og betal hos Posten.',
        styles.santa
      );

      console.log(
        '%c🎅 GOD JUL FRA NORTH POLE ENGINEERING™',
        styles.santa
      );

    } catch (error) {
      console.error(`
%c
       (╥﹏╥)

  🚨 CHRISTMAS CRISIS 🚨
  SLEDEN HAR KRÆSJET!
      `, styles.error);

      console.error(`💥 ${error.message}`);

      console.warn(
        `🎁 ${completed} mottakere bekreftet før feilen.`
      );

      console.warn(
        '🔍 Kontroller bestillingen før du prøver igjen.'
      );

      console.warn(
        '⚠️ Ikke kjør hele listen på nytt. Unngå duplikater.'
      );

      console.log(
        '🦌 Rudolf er ikke skadet. Bare litt skuffet.'
      );

    } finally {
      isRunning = false;
    }
  }

  window.addRecipients = addRecipients;
  window.christmasHelp = christmasHelp;

  console.log(`
%c
             ★
            /_\\
           /o  \\
          /_____\\
         / o   o \\
        /_________\\
       / o   o   o \\
      /_____________\\
            |||
            |||

   🎅 SANTA'S POSTAL AUTOMATION
      North Pole Engineering™

   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `, styles.tree);

  console.log(
    '%c🎄 Ho ho ho! Scriptet er lastet inn!',
    styles.santa
  );

  console.log('✅ Nissens verksted er operativt.');
  console.log('📮 Klar for adresser.');
  console.log('🛷 Maks 10 mottakere per sledetur.');
  console.log('🧝 Alvene står klare.');
  console.log('🦌 Rudolf er fulladet.');
  console.log('💳 Nissen har ikke tilgang til Vipps.');

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  console.log(
    '%c▶ Kjør addRecipients([...]) for å starte.',
    styles.gold
  );

  console.log(
    '%c📜 Kjør christmasHelp() for hjelp.',
    styles.gold
  );
})();
