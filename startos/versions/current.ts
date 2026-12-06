import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US: [
    'Requires StartOS 0.4.2 or later.',
    '',
    "Scriptwerk's access to Bitcoin's data is limited to its RPC credentials. If Scriptwerk uses Bitcoin on this server, update Bitcoin when StartOS asks.",
    'The Bitcoin RPC proxy accepts only the seven methods the app uses. Other methods are rejected.',
    'QR video frames are slower so weak cameras can read them. The enlarged QR uses most of the screen. The close button on the enlarged QR is gone — click outside to dismiss.',
  ].join('\n'),
  de_DE: [
    'Erfordert StartOS 0.4.2 oder neuer.',
    '',
    'Der Zugriff von Scriptwerk auf die Daten von Bitcoin ist auf dessen RPC-Zugangsdaten beschränkt. Wenn Scriptwerk Bitcoin auf diesem Server nutzt, aktualisiere Bitcoin, sobald StartOS dazu auffordert.',
    'Der Bitcoin-RPC-Proxy nimmt nur die sieben Methoden an, die die App nutzt. Andere werden abgelehnt.',
    'QR-Video-Frames sind langsamer, damit schwache Kameras mitkommen. Der vergrößerte QR nutzt fast den ganzen Bildschirm. Der Schließen-Button am vergrößerten QR ist weg — Klick neben das Fenster schließt.',
  ].join('\n'),
  es_ES: [
    'Requiere StartOS 0.4.2 o posterior.',
    '',
    'El acceso de Scriptwerk a los datos de Bitcoin se limita a sus credenciales RPC. Si Scriptwerk usa Bitcoin en este servidor, actualiza Bitcoin cuando StartOS lo pida.',
    'El proxy RPC de Bitcoin acepta solo los siete métodos que usa la app. Los demás se rechazan.',
    'Los fotogramas del QR en vídeo son más lentos para que las cámaras débiles los lean. El QR ampliado ocupa casi toda la pantalla. El botón de cerrar del QR ampliado desaparece — pulsa fuera para cerrar.',
  ].join('\n'),
  pl_PL: [
    'Wymaga StartOS 0.4.2 lub nowszego.',
    '',
    'Dostęp Scriptwerk do danych Bitcoina ogranicza się do jego danych uwierzytelniających RPC. Jeśli Scriptwerk korzysta z Bitcoina na tym serwerze, zaktualizuj Bitcoina, gdy StartOS o to poprosi.',
    'Proxy RPC Bitcoina przyjmuje tylko siedem metod, których używa aplikacja. Pozostałe są odrzucane.',
    'Klatki QR wideo są wolniejsze, żeby słabe kamery nadążyły. Powiększony QR zajmuje prawie cały ekran. Przycisk zamknięcia przy powiększonym QR zniknął — kliknij obok, by zamknąć.',
  ].join('\n'),
  fr_FR: [
    'Nécessite StartOS 0.4.2 ou une version ultérieure.',
    '',
    'L’accès de Scriptwerk aux données de Bitcoin se limite à ses identifiants RPC. Si Scriptwerk utilise Bitcoin sur ce serveur, mettez Bitcoin à jour lorsque StartOS le demande.',
    'Le proxy RPC Bitcoin n’accepte que les sept méthodes utilisées par l’app. Les autres sont rejetées.',
    'Les images du QR vidéo sont plus lentes pour que les caméras faibles suivent. Le QR agrandi occupe presque tout l’écran. Le bouton fermer du QR agrandi a disparu — cliquez à côté pour fermer.',
  ].join('\n'),
}

export const current = VersionInfo.of({
  version: '0.1.75:0',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
