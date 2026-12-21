// This optional calendar is the only edition-specific file.
// Set edition to null to use the five studies without dates.
(() => {
  const edition = {
    name: 'Spring 2027',
    weeks: [
      { date: '2027-02-22', session: 'Half session' },
      { date: '2027-03-01', session: 'Half session' },
      { date: '2027-03-08', session: 'Half session' },
      { date: '2027-03-15', session: 'Full session' },
      { date: '2027-03-22', session: 'Full session' }
    ],
    fieldSite: 'Field site to be confirmed.',
    deadline: {
      at: '2027-03-26T23:59:00+04:00',
      zone: 'UAE time',
      label: 'Proposed deadline'
    }
  };
  if (!edition) return;

  function calendarDate(iso, options) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options })
      .format(new Date(iso.slice(0, 10) + 'T12:00:00Z'));
  }

  function time(iso, text) {
    const element = document.createElement('time');
    element.dateTime = iso;
    element.textContent = text;
    return element;
  }

  document.querySelectorAll('[data-edition]').forEach(node => {
    node.textContent = edition.name;
  });
  document.querySelectorAll('[data-week]').forEach(node => {
    const slot = edition.weeks[Number(node.dataset.week) - 1];
    if (!slot) return;
    const full = node.hasAttribute('data-session');
    const date = calendarDate(slot.date, { day: 'numeric', month: full ? 'long' : 'short' });
    node.append(' · ', time(slot.date, date));
    if (full && slot.session) node.append(' · ' + slot.session);
  });
  document.querySelectorAll('[data-field-site]').forEach(node => {
    if (edition.fieldSite) node.textContent = ' ' + edition.fieldSite;
  });
  document.querySelectorAll('[data-deadline]').forEach(node => {
    if (!edition.deadline) return;
    const { at, zone, label } = edition.deadline;
    const day = calendarDate(at, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    node.append(label + ' · ', time(at, day + ' · ' + at.slice(11, 16) + ' ' + zone));
    node.hidden = false;
  });
})();
