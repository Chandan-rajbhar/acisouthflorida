export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function downloadPdhCertificate(member, event) {
  const certContent = [
    '============================================================',
    '        AMERICAN CONCRETE INSTITUTE - SOUTH FLORIDA         ',
    '           CERTIFICATE OF COMPLETION / PDH CREDIT           ',
    '============================================================',
    '',
    `Recipient:        ${member.name}`,
    `Membership ID:    ${member.id}`,
    `Organization:     ${member.company}`,
    '',
    `Program Title:    ${event.title}`,
    `Category:         ${event.category}`,
    `Date:             ${event.date}`,
    `Location:         ${event.venue}, ${event.county}`,
    `Instructor:       ${event.speaker?.name || 'ACI South Florida Faculty'}`,
    '',
    `PDH Credits:      ${event.pdh.toFixed(1)} Professional Development Hours`,
    `Verification ID:  ACI-PDH-${event.id.toUpperCase()}-2026`,
    '',
    'Authorized by ACI South Florida Chapter Education Committee.',
    '============================================================',
  ].join('\n')

  downloadTextFile(`ACI-PDH-Certificate-${event.id}.txt`, certContent)
}
